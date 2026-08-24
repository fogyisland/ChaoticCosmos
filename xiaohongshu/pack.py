# vibecomos/xiaohongshu/pack.py
#
# 把 ../dist/ 打包成小红书小工具 zip —— **扁平结构**(所有文件在 zip 根目录)。
#
# 小红书小工具上传校验只接受单层目录结构,带 assets/ 这种子目录的包会被拒。
# 扁平化两个动作:
#   1) 文件 zip arcname 去掉父目录前缀(只留 basename)
#   2) index.html 里 <script src="./assets/X"> → <script src="./X">
#      index.html 是入口,它的引用路径必须跟实际文件位置一致。
#
# 之所以不用 PowerShell 的 Compress-Archive:
#   它在 Windows 上会用反斜杠 \\ 作为 zip entry 的分隔符,
#   小红书上传校验器拒绝带 \\ 的包(只识别 POSIX 风格的 / 分隔符)。
#
# 用法:python pack.py <src_dir> <out_zip>

import argparse
import fnmatch
import os
import sys
import zipfile

def pack(src: str, out: str, excludes: list[str] | None = None) -> None:
    src = os.path.abspath(src)
    out = os.path.abspath(out)
    excludes = excludes or []
    if os.path.exists(out):
        os.remove(out)
    count = 0
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for root, _dirs, files in os.walk(src):
            for f in files:
                if f.endswith('.map'):
                    continue
                full = os.path.join(root, f)
                # 扁平:arcname 只用 basename(去掉 dist/assets/ 这种前缀)。
                # dist 里所有文件 basename 唯一(vite 输出的 hash 保证),
                # 不会冲突。如果将来加未带 hash 的同名文件,这里会
                # 互相覆盖,需要加 collision 检测。
                arcname = os.path.basename(full)
                rel = os.path.relpath(full, src).replace(os.sep, '/')
                if any(fnmatch.fnmatch(rel, ex) for ex in excludes):
                    continue
                # index.html 要改写 ./assets/ 引用路径 → 根相对
                if f == 'index.html':
                    with open(full, 'r', encoding='utf-8') as fp:
                        html = fp.read()
                    # 把 "./assets/X" 全部改成 "./X"
                    html = html.replace('"./assets/', '"./')
                    html = html.replace('"/assets/', '"')
                    zf.writestr(arcname, html.encode('utf-8'))
                else:
                    zf.write(full, arcname)
                count += 1
    size = os.path.getsize(out)
    print(f'[pack] {count} files (flat) → {out}  ({size/1024:.1f} KB)')

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description='把目录打成扁平 zip (强制正斜杠)')
    parser.add_argument('src', help='源目录')
    parser.add_argument('out', help='输出 zip 路径')
    parser.add_argument('--exclude', '-e', action='append', default=[],
                        help='排除 glob,可多次传入 (例如 deploy/*)')
    args = parser.parse_args()
    pack(args.src, args.out, args.exclude)
