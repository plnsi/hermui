# bun run check [ui ...]: Hermes' validator and doctor on each UI as git has it staged (every tracked UI by default).
set -e
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
git checkout-index -a --prefix="$tmp/repo/"
uis=${*:-$(git ls-files 'ui/*/plugin.yaml' | xargs -n1 dirname | xargs -n1 basename)}  # every UI git tracks
for ui in $uis; do
  name=hermui-$ui
  mv "$tmp/repo/ui/$ui" "$tmp/$name"
  echo "== ui/$ui ($name)"
  hermes plugins validate "$tmp/$name"
  hermes plugins doctor "$tmp/$name" --ci
done
