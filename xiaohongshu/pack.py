# vibecomos/xiaohongshu/pack.py
#
# 把 ../dist/ 打包成小红书小工具 zip。
#
# 为什么不用 PowerShell 的 Compress-Archive:
#   它在 Windows 上会用反斜杠 \\ 作为 zip entry 的分隔符,
#   小红书上传校验器拒绝带 \\ 的包(只识别 POSIX 风格的 / 分隔符)。
#
# Python 的 zipfile.ZipFile.write(filepath, arcname) 接收 arcname 时
# 按原样写入,所以只要保证 arcname 用 / 就稳。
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
                rel = os.path.relpath(full, src).replace(os.sep, '/')
                if any(fnmatch.fnmatch(rel, ex) for ex in excludes):
                    continue
                zf.write(full, rel)
                count += 1
    size = os.path.getsize(out)
    print(f'[pack] {count} files → {out}  ({size/1024:.1f} KB)')

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description='把目录打成 zip (强制正斜杠)')
    parser.add_argument('src', help='源目录')
    parser.add_argument('out', help='输出 zip 路径')
    parser.add_argument('--exclude', '-e', action='append', default=[],
                        help='排除 glob,可多次传入 (例如 deploy/*)')
    args = parser.parse_args()
    pack(args.src, args.out, args.exclude)
