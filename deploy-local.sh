#!/bin/sh
# Rebuilds custom/web-build from the fork build + keeps the app injects. Run after lage build:browser.
set -e
S=~/actual-restore-20261127/src/home/ubuntu/actual-server/actual-budget
B=~/actual-native-rebrush/packages/desktop-client/build
NEW=$S/custom/web-build.new
rm -rf $NEW; cp -R $B $NEW
for f in user-session-inject.js imagin-import-inject.js descargando-progress-inject.js deferred-nav-loader.js inversiones-nav-inject.js evolucion-nav-inject.js hogar-nav-inject.js deudas-nav-inject.js; do cp $S/custom/injects/$f $NEW/static/js/$f; done
python3 -I - "$NEW/index.html" <<'P'
import sys
p=sys.argv[1]; h=open(p).read()
s='<script src="/static/js/imagin-import-inject.js?v=10"></script><script src="/static/js/descargando-progress-inject.js?v=2"></script><script src="/static/js/deferred-nav-loader.js?v=9"></script>'
assert '</body>' in h and 'imagin-import-inject' not in h
open(p,'w').write(h.replace('</body>',s+'</body>'))
P
chmod -R a+rX $NEW
rm -rf $S/custom/web-build.old; mv $S/custom/web-build $S/custom/web-build.old; mv $NEW $S/custom/web-build
cd $S && docker compose -f compose.vps.yml -p actual-vps up -d --force-recreate --no-deps actual
