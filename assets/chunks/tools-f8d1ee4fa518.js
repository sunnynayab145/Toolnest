export * from "./chunk-XQCKKP57.js";
import {c as oldList,f as oldNames,va as icon} from "./chunk-XQCKKP57.js";
const extra={"photopdf":"JPG to PDF","mergepdf":"Merge PDF","resize":"Image Resizer & Converter","csvjson":"CSV to JSON"}, art={"photopdf":"/logos/jpg-to-pdf.webp","mergepdf":"/logos/merge-pdf.webp","resize":"/logos/image-resizer.webp","csvjson":"/logos/csv-to-json.webp"};
export const c=[...oldList,...Object.keys(extra)],f={...oldNames,...extra};
export function va({item}){return icon({item:item.kind==="tools"&&!item.image&&Object.hasOwn(art,item.engine)?{...item,image:art[item.engine]}:item})}
