import os, shutil, threading, http.server, functools, json
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent.parent
OUT = ROOT / "out"
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(OUT)))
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
    def assert_layout(width):
        geometry=p.evaluate("""() => {
          const viewport=document.documentElement.clientWidth;
          const box=(selector)=>{
            const el=document.querySelector(selector);
            if (!el || !el.getClientRects().length) return null;
            const r=el.getBoundingClientRect(), css=getComputedStyle(el);
            return {x:r.x,width:r.width,left:parseFloat(css.paddingLeft),right:parseFloat(css.paddingRight)};
          };
          return {viewport,innerWidth,scrollWidth:document.documentElement.scrollWidth,
            main:box('main'),header:box('header'),bar:box('.bar'),nav:box('nav'),
            crumb:box('.crumb'),hero:box('.hero'),article:box('article'),
            networks:box('.network-groups'),faucets:box('.faucet-groups')};
        }""")
        assert geometry['innerWidth']==width, geometry
        assert geometry['scrollWidth']==geometry['viewport'],geometry
        viewport=geometry['viewport']
        gutter=16 if width<=720 else min(32,max(24,width*.015))
        for key in ['main','header','bar','nav']:
            box=geometry[key]
            if box is None: continue
            assert abs(box['width']-viewport)<=1 and abs(box['x'])<=1,(key,geometry)
            if key!='header':
                assert abs(box['left']-gutter)<=1 and abs(box['right']-gutter)<=1,(key,geometry)
        for key in ['crumb','hero','article','networks','faucets']:
            box=geometry[key]
            if box is None: continue
            assert abs(box['width']-(viewport-2*gutter))<=1 and abs(box['x']-gutter)<=1,(key,geometry)
        return geometry
    for width,height,file in [(2560,1080,'desktop'),(1920,1080,None),(390,844,'mobile')]:
        p.set_viewport_size(dict(width=width,height=height))
        go()
        assert p.title()=='Timtamz • Network Guide'
        assert p.evaluate("""async()=> {const imgs=Array.from(document.querySelectorAll('link[rel*=icon]'));return imgs.length===3 && (await Promise.all(imgs.map(async l=>{let i=new Image();i.src=l.href;await i.decode();return i.width===parseInt(l.sizes.value)}))).every(Boolean)}""")
        geometry=assert_layout(width)
        print(f"Home {width}px: {json.dumps(geometry)}")
        if os.getenv('PREVIEW') and file: p.screenshot(path=str(ROOT / 'public/assets/docs' / (file + '.png')),full_page=False)
    click('Menu')
    assert p.locator('nav').is_visible()
    assert_layout(390)
    paths=list(OUT.rglob('index.html'))
    paths=[x for x in paths if x.parent.name!='404' and 'legacy' not in x.parts]
    assert len(paths)==36
    for width,height in [(2560,1080),(1920,1080),(390,844)]:
        p.set_viewport_size(dict(width=width,height=height))
        for path in paths:
            go(path.relative_to(OUT).as_posix().replace('index.html',''))
            assert_layout(width)
            if width==390:
                for href in p.locator('a').evaluate_all('items=>items.map(a=>a.getAttribute("href"))'):
                    if href.startswith('/'): assert (OUT/href[1:].split('?')[0].split('#')[0]/'index.html').exists(),href
        for route,selector,min_cols in [('learn/','.gridder',5),('networks/','.network-groups',2),('faucets/','.faucet-groups',3)]:
            go(route)
            geometry=assert_layout(width)
            columns=p.locator(selector).first.evaluate("el=>getComputedStyle(el).gridTemplateColumns.split(' ').length")
            assert columns==1 if width==390 else columns>=min_cols,(route,width,columns)
            print(f"{route} {width}px: {columns} columns; {json.dumps(geometry)}")
        go('networks/')
        for mode in ['Compare','Table']:
            click(mode)
            assert_layout(width)
        if width==390:
            table=p.locator('.network-table-wrap').evaluate("el=>({client:el.clientWidth,scroll:el.scrollWidth})")
            assert table['scroll']>table['client'],table
    print('36 routes at 3 viewport sizes, directory modes, grids, internal links, title and icons passed')
    go('networks/')
    records=json.loads((ROOT / 'src' / 'data' / 'networks.json').read_text())
    ids=[n['id'] for n in records]
    assert ids==[1,11155111,8453,84532,42161,421614,10,11155420,137,80002,56,97,43114,43113,59144,59141,91342]
    assert p.locator('.network-card').count()==17
    assert p.locator('[data-ecosystem]').count()==9
    p.get_by_label('Find network').fill('84532')
    assert p.locator('.network-card').count()==1
    p.get_by_label('Find network').fill('')
    p.get_by_label('Filter',exact=True).select_option('Layer 1')
    assert p.locator('.network-card').count()==8
    p.get_by_label('Filter',exact=True).select_option('Layer 2')
    assert p.locator('.network-card').count()==9
    click('Testnet Only')
    assert p.locator('.network-card').count()==9
    click('Testnet Only')
    click('Compare')
    assert p.locator('.compare section').count()==17
    p.get_by_label('Find network').fill('Base')
    assert p.locator('.compare section').count()==2
    p.get_by_role('button',name='Copy Chain ID for Base Mainnet').click()
    assert p.evaluate('navigator.clipboard.readText()')=='8453'
    click('☆ Bookmark')
    p.reload()
    has('★ Bookmarked')
    click('Table')
    p.get_by_label('Filter',exact=True).select_option('Testnet')
    assert p.locator('tbody tr[data-chain-id]').count()==9
    # Validate the v1 Base-only index migration without confusing index 1 with Ethereum ID 1.
    p.evaluate("""localStorage.setItem('tim-guide',JSON.stringify({...JSON.parse(localStorage.getItem('tim-guide')),version:1,stars:[0,1]}))""")
    go('notebook/')
    assert p.evaluate("JSON.parse(localStorage.getItem('tim-guide')).version")==2
    assert p.evaluate("JSON.parse(localStorage.getItem('tim-guide')).stars")==[8453,84532]
    assert p.get_by_role('link',name='Base Mainnet',exact=True).count()==1
    assert p.get_by_role('link',name='Base Sepolia',exact=True).count()==1
    go('1/')
    has('Mainnet uses real assets')
    assert p.locator('.faucet-card').count()==0
    go('faucets/')
    assert p.locator('[data-faucet-chain]').count()==9
    assert p.locator('.faucet-card').count()==10
    has('Free with conditions')
    go('networks/')
    if os.getenv('PREVIEW'):
        for width,height,file in [(2560,1080,'directory-desktop'),(390,844,'directory-mobile')]:
            p.set_viewport_size(dict(width=width,height=height))
            go('networks/')
            p.screenshot(path=str(ROOT / 'public/assets/docs' / (file + '.png')),full_page=False)
    p.set_viewport_size(dict(width=390,height=844))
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
    go('42161/')
    def rpc_arb(route):
        assert route.request.post_data_json['method']=='eth_chainId'
        route.fulfill(json={'id':1,'jsonrpc':'2.0','result':'0xa4b1'},headers={'Access-Control-Allow-Origin':'*'})
    p.route('https://arb1.arbitrum.io/rpc',rpc_arb)
    click('Check RPC')
    has('Chain ID 42161 matched')
    go('80002/')
    p.route('https://polygon-amoy.drpc.org/**',lambda route: route.abort())
    click('Check RPC')
    has('Unavailable')
    assert not errors,errors
    print('7 exercises, passport, RPC mismatch and cache passed')
    browser.close()
