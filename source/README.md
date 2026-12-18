# Stockfish's source code

Chess 3D's hints, move ratings, Coach's warnings and game reviews come from Stockfish 19 Lite, compiled to
WebAssembly by Stockfish.js 19.0.1 (the npm package `stockfish`, version 19.0.1). Stockfish is free
software under the GNU General Public License, version 3. This folder keeps a copy of the complete source
code of the build Chess 3D carries, so that it is always to be found with the app.

| File | What it is |
| --- | --- |
| `stockfish.js-19.0.1.tar.gz` | Stockfish.js at its release v19.0.1 (commit `0d5dd7944f88c817c07a26bc4fb1905d5f9c46d6` of https://github.com/nmrugg/stockfish.js): Stockfish's C++ source, the WebAssembly glue code and the build script. The licence is `Copying.txt`, inside. |
| `nn-61e7af4bb97d.nnue` | The neural network built into the Lite engine (its name is the start of its SHA-256). Its authors published it under CC0, as public domain: https://tests.stockfishchess.org/nns?network_name=nn-61e7af4bb97d. This copy was taken out of the engine Chess 3D carries, and its SHA-256 matches its name. |

SHA-256:

    4aba46640e862739882af986b78cb962dc57e6317e6526a26ae405e33fb21439  stockfish.js-19.0.1.tar.gz
    61e7af4bb97d51eeeb25d322916f86513b5cd3a827ce189c98c6e31946f99e5b  nn-61e7af4bb97d.nnue

## Building it

1. Unpack the archive, and put `nn-61e7af4bb97d.nnue` into its `src` folder (otherwise the build
   downloads it).
2. Install emscripten 6.0.9, the version the build expects.
3. In the unpacked folder, run `node build.js --single-threaded --lite -f` (the same as
   `npm run build-single-lite`).

That makes `stockfish-19-lite-single.js` and `stockfish-19-lite-single.wasm` in `src`: the engine that
Chess 3D carries, unmodified, in its page.

Stockfish's own source code, and its authors: https://github.com/official-stockfish/Stockfish.
