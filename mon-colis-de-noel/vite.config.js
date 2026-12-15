import {defineConfig} from 'vite'
import {fileURLToPath} from 'node:url'
const parent=fileURLToPath(new URL('../',import.meta.url))
export default defineConfig({base:'./',server:{fs:{allow:[parent]}},build:{
  outDir:parent+'dist/mon-colis-de-noel',emptyOutDir:true,chunkSizeWarningLimit:940
}})
