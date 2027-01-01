"""Builds the Microsoft Store package of Cross Country Chaos (the live website inside Edge) with the Windows SDK.
Used because the free PWABuilder packaging service was down on 2027-01-01. The manifest follows the shape PWABuilder
produced for BIRCO's other games; identity is from Partner Center > Cross Country Chaos > Product identity (public)."""
import glob, hashlib, io, os, subprocess, urllib.request
from PIL import Image

SITE = 'https://cross-country-chaos.pages.dev'
START = SITE + '/?app=windows'  # store flag (car-game src/storeapp.js): the look-alike cars are left out
NAME, ID, VERSION = 'Cross Country Chaos', 'BIRCOInc.CrossCountryChaos', '1.0.1.0'


def app_id(manifest_id):  # how Edge names an installed web app
    d = hashlib.sha256(hashlib.sha256(manifest_id.encode()).digest()).digest()[:16]
    return ''.join(chr(97 + (b >> 4)) + chr(97 + (b & 15)) for b in d)


assert app_id('https://web-production-20ab6605.up.railway.app/') == 'idhhmfoglbalinjgbodjhhggjdfeleak'
params = (f'--app-id={app_id(SITE + "/")} --ip-edge-aumid=Microsoft.MicrosoftEdge.Stable_8wekyb3d8bbwe!MSEDGE '
          f'--app-fallback-url={START} --display-mode=fullscreen --windows-store-app')

os.makedirs('pkg/Images', exist_ok=True)
os.makedirs('pkg/Public', exist_ok=True)
open('pkg/Public/readme.txt', 'w').write(NAME)
req = urllib.request.Request(SITE + '/icons/icon-512.png', headers={'User-Agent': 'birco-ci'})
icon = Image.open(io.BytesIO(urllib.request.urlopen(req).read())).convert('RGBA')


def save(name, w, h, fill=1.0):
    side = round(min(w, h) * fill)
    img = Image.new('RGBA', (w, h), (0, 0, 0, 255 if w != h else 0))
    img.alpha_composite(icon.resize((side, side), Image.LANCZOS), ((w - side) // 2, (h - side) // 2))
    img.save(f'pkg/Images/{name}.png')


sizes = {'StoreLogo': (50, 50), 'Square150x150Logo': (150, 150), 'Square44x44Logo': (44, 44), 'SmallTile': (71, 71),
         'Wide310x150Logo': (310, 150), 'LargeTile': (310, 310), 'SplashScreen': (620, 300)}
for name, (w, h) in sizes.items():
    for scale in (100, 125, 150, 200, 400):
        save(f'{name}.scale-{scale}', round(w * scale / 100), round(h * scale / 100))
for t in (16, 24, 32, 48, 256):
    for suffix in ('', '_altform-unplated', '_altform-lightunplated'):
        save(f'Square44x44Logo.targetsize-{t}{suffix}', t, t)

manifest = f'''<?xml version="1.0" encoding="utf-8"?>
<Package xmlns="http://schemas.microsoft.com/appx/manifest/foundation/windows10" xmlns:uap="http://schemas.microsoft.com/appx/manifest/uap/windows10" xmlns:uap3="http://schemas.microsoft.com/appx/manifest/uap/windows10/3" xmlns:uap10="http://schemas.microsoft.com/appx/manifest/uap/windows10/10" xmlns:rescap="http://schemas.microsoft.com/appx/manifest/foundation/windows10/restrictedcapabilities" IgnorableNamespaces="uap uap3 uap10 rescap">
 <Identity Name="{ID}" Publisher="CN=147EDDC1-5AD3-47BB-96CF-9B540C379607" Version="{VERSION}" ProcessorArchitecture="neutral"/>
 <Properties>
  <DisplayName>{NAME}</DisplayName>
  <PublisherDisplayName>BIRCO, Inc.</PublisherDisplayName>
  <Logo>Images\\StoreLogo.png</Logo>
 </Properties>
 <Dependencies>
  <TargetDeviceFamily Name="Windows.Desktop" MinVersion="10.0.19041.0" MaxVersionTested="10.0.19041.0"/>
  <uap10:HostRuntimeDependency Name="Microsoft.MicrosoftEdge.Stable" Publisher="CN=Microsoft Corporation, O=Microsoft Corporation, L=Redmond, S=Washington, C=US" MinVersion="1.0.0.0"/>
 </Dependencies>
 <Resources>
  <Resource Language="en-us"/>
 </Resources>
 <Applications>
  <Application Id="App" uap10:HostId="PWA" uap10:Parameters="{params}">
   <uap:VisualElements DisplayName="{NAME}" Description="{NAME}" BackgroundColor="transparent" Square150x150Logo="Images\\Square150x150Logo.png" Square44x44Logo="Images\\Square44x44Logo.png">
    <uap:DefaultTile Square71x71Logo="Images\\SmallTile.png" Wide310x150Logo="Images\\Wide310x150Logo.png" Square310x310Logo="Images\\LargeTile.png"/>
    <uap:SplashScreen Image="Images\\SplashScreen.png" BackgroundColor="#000000"/>
   </uap:VisualElements>
   <Extensions>
    <uap3:Extension Category="windows.appExtension">
     <uap3:AppExtension Name="microsoft.store.edgePWA" Id="MicrosoftEdge" DisplayName="Microsoft Edge" Description="Microsoft Edge" PublicFolder="Public"/>
    </uap3:Extension>
    <uap3:Extension Category="windows.appExtension">
     <uap3:AppExtension Name="com.ms.webapp.internals.4" Id="{ID}" PublicFolder="Public" DisplayName="Edge External WebApp Internals" Description="parameters?{params};profile-directory?Default;start-url?{START}"/>
    </uap3:Extension>
   </Extensions>
  </Application>
 </Applications>
 <Capabilities>
  <rescap:Capability Name="runFullTrust"/>
 </Capabilities>
</Package>
'''
open('pkg/AppxManifest.xml', 'w', encoding='utf-8').write(manifest)


def sdk(tool):
    found = sorted(glob.glob(rf'C:\Program Files (x86)\Windows Kits\10\bin\10.*\x64\{tool}.exe'))
    return found[-1]


def run(*a):
    subprocess.run(a, check=True)


os.makedirs('out', exist_ok=True)
run(sdk('makepri'), 'createconfig', '/cf', 'priconfig.xml', '/dq', 'en-US', '/o')
# One resources.pri for every scale: drop the auto split into separate resource packages.
cfg = open('priconfig.xml', encoding='utf-8-sig').read()
a, b = cfg.find('<packaging>'), cfg.find('</packaging>')
if a >= 0:
    cfg = cfg[:a] + cfg[b + len('</packaging>'):]
open('priconfig.xml', 'w', encoding='utf-8').write(cfg)
run(sdk('makepri'), 'new', '/pr', 'pkg', '/cf', 'priconfig.xml', '/mn', r'pkg\AppxManifest.xml', '/of', r'pkg\resources.pri', '/o')
os.makedirs('bundle', exist_ok=True)
run(sdk('makeappx'), 'pack', '/d', 'pkg', '/p', rf'bundle\{ID}_{VERSION}_neutral.msix', '/o')
run(sdk('makeappx'), 'bundle', '/d', 'bundle', '/p', rf'out\{NAME}.msixbundle', '/bv', VERSION, '/o')
open('out/BUILD.txt', 'w').write(f'{NAME} {VERSION}\n{params}\nstart {START}\n')
