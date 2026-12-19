import {ESPLoader,Transport} from 'esptool-js';
import MD5 from 'md5';
window.POOMFLASH={ESPLoader,Transport,md5:d=>MD5(d)};
