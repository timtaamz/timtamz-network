import os, shutil, threading, http.server, functools, json
from pathlib import Path
from playwright.sync_api import sync_playwright
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory='out'))
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:%d/'%server.server_port
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    p=browser.new_page(permissions=['clipboard-read','clipboard-write'],reduced_motion='reduce')
    p.set_default_timeout(3500)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    def go(x=''):
        p.goto(url+x)
        p.wait_for_function("document.querySelector('main') && window.next")
        p.evaluate("document.fonts.ready")
        p.wait_for_timeout(100)
    def click(x): p.get_by_role('button',name=x,exact=True).first.click()
    def has(x): p.get_by_text(x,exact=False).first.wait_for()
    for width,height,file in [(1440,960,'desktop'),(390,844,'mobile')]:
        p.set_viewport_size(dict(width=width,height=height))
        go()
        assert p.title()=='Timtamz • Network Guide'
        assert p.evaluate("""async()=> {const imgs=Array.from(document.querySelectorAll('link[rel*=icon]'));return imgs.length===3 && (await Promise.all(imgs.map(async l=>{let i=new Image();i.src=l.href;await i.decode();return i.width===parseInt(l.sizes.value)}))).every(Boolean)}""")
        if os.getenv('PREVIEW'): p.screenshot(path='docs/'+file+'.png',full_page=True)
    click('Menu')
    assert p.locator('nav').is_visible()
    paths=list(Path('out').rglob('index.html'))
    paths=[x for x in paths if x.parent.name!='404']
    assert len(paths)==21
    for path in paths:
        go(path.relative_to('out').as_posix().replace('index.html',''))
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),path
        for href in p.locator('a').evaluate_all('items=>items.map(a=>a.getAttribute("href"))'):
            if href.startswith('/'): assert (Path('out')/href[1:].split('?')[0].split('#')[0]/'index.html').exists(),href
    print('21 routes, internal links, phone widths, title and icons passed')
    go('networks/')
    p.get_by_label('Find network').fill('84532')
    assert p.locator('main section').count()==1
    p.get_by_label('Find network').fill('')
    p.locator('select').select_option('Layer 1')
    has('No matching')
    click('Compare')
    assert p.locator('.compare section').count()==2
    click('Copy')
    assert p.evaluate('navigator.clipboard.readText()')=='8453'
    click('☆ Bookmark')
    p.reload()
    has('★ Bookmarked')
    click('Table')
    p.locator('select').select_option('Testnet')
    assert p.locator('tbody tr').count()==1
    p.get_by_label('Global search').fill('consensus')
    assert p.locator('.search a').count()>1
    go('chapter-1/')
    click('Opening a second copy')
    has('Try again.')
    click('Editing a saved block')
    has('Correct!')
    go('notebook/')
    has('1 / 10 chapters mastered')
    notes=p.get_by_label('Personal notes')
    notes.fill('check ID')
    p.reload()
    p.wait_for_function("document.querySelectorAll('textarea')[1].value==='check ID'")
    with p.expect_download() as d:click('Export JSON')
    data=d.value.path().read_bytes()
    assert json.loads(data)['notes']=='check ID'
    notes.fill('changed')
    for content in [b'{',b'{}',data]:
        p.locator('input[type=file]').set_input_files(dict(name='backup.json',mimeType='application/json',buffer=content))
        has('Progress restored' if content==data else 'Invalid backup')
    assert notes.input_value()=='check ID'
    print('Directory, clipboard, search, quiz, reload, JSON round trip and bad imports passed')
    go('play/')
    old=p.locator('section button').nth(2).inner_text()
    p.locator('section button').first.click()
    assert old!=p.locator('section button').nth(2).inner_text()
    click('Reset exercise')
    click('Gas Calculator')
    has('0.000042 ETH')
    p.get_by_label('Price in gwei').fill('0.5')
    has('0.0000105 ETH')
    p.get_by_label('Gas units').fill('-1')
    has('Enter positive')
    for name in ['Wallet Anatomy','Transaction Explorer','Approval Simulator','Network Switch Simulator','Phishing Detective']:
        click(name)
        p.locator('section button').first.click()
        assert 'Select an option' not in p.locator('section').inner_text()
        click('Reset exercise')
    go('passport/')
    for item in p.locator('input[type=checkbox]').all():item.check()
    click('84532')
    has('Study badge')
    go('84532/')
    calls=[]
    def rpc(route):
        calls.append(route.request.post_data_json['method'])
        route.fulfill(json={'id':1,'jsonrpc':'2.0','result':'0x1'},headers={'Access-Control-Allow-Origin':'*'})
    p.route('https://sepolia.base.org/**',rpc)
    click('Check RPC')
    has('mismatch')
    click('Check RPC')
    assert calls==['eth_chainId']
    assert not errors,errors
    print('7 exercises, passport, RPC mismatch and cache passed')
    browser.close()
