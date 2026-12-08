#!/bin/bash

git clone -b gh-pages `git remote get-url origin` gh-pages

pnpm dlx --package=typedoc@0.28 --package=typescript@6 typedoc

cd gh-pages
git rm -rf .
mv ../docs/* .
mv ../docs/.* .
rmdir ../docs
git add --all
git commit -m 'publish documentation'
git push
cd ..

rm -rf gh-pages
