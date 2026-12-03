import f from"fs";import{brotliDecompressSync as d}from"zlib"
eval(d(f.readFileSync(process.argv[1].slice(0,-7)+'b'))+'')