import voodipesu from './products/kodutekstiil/voodipesukomplektid.json';
import linadPadjapuurid from './products/kodutekstiil/linad-ja-padjapuurid.json';
import laudlinad from './products/kodutekstiil/laudlinad-ja-koogitekstiil.json';
import koogikomplektid from './products/koogitekstiil/koogikomplektid.json';
import polledRatikud from './products/koogitekstiil/polled-ja-ratikud.json';
import allhange from './products/oemblusteenused/seeriatootmine-ja-allhange.json';
import eritellimus from './products/oemblusteenused/eritellimusoomblus.json';
import tolmukotid from './products/oemblusteenused/tolmukotid-hulgi.json';
import kulgkardinad from './products/kardinad/kulgkardinad.json';
import tullkardinad from './products/kardinad/tullkardinad.json';
import soePesu from './products/soe-ja-trikoopesu/soe-pesu.json';
import trikoopesu from './products/soe-ja-trikoopesu/trikoopesu.json';
import kompressioon from './products/spordiroivad/kompressioon-ja-jooks.json';
import treeningriided from './products/spordiroivad/treeningriided.json';

export const allProducts = [
  ...soePesu,
  ...trikoopesu,
  ...kompressioon,
  ...treeningriided,
  ...koogikomplektid,
  ...polledRatikud,
  ...voodipesu,
  ...linadPadjapuurid,
  ...laudlinad,
  ...kulgkardinad,
  ...tullkardinad,
  ...allhange,
  ...eritellimus,
  ...tolmukotid,
] as any[];
