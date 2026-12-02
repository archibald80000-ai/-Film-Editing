import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

loadFont({family: 'Songti', url: staticFile('fonts/SongtiSC-Black.ttf'), weight: '900'});
loadFont({family: 'Songti', url: staticFile('fonts/SongtiSC-Bold.ttf'), weight: '700'});
loadFont({family: 'Songti', url: staticFile('fonts/SongtiSC-Regular.ttf'), weight: '400'});
loadFont({family: 'Songti', url: staticFile('fonts/SongtiSC-Light.ttf'), weight: '300'});
loadFont({family: 'Hira', url: staticFile('fonts/HiraginoSansGB-W6.ttf'), weight: '600'});
loadFont({family: 'Hira', url: staticFile('fonts/HiraginoSansGB-W3.ttf'), weight: '300'});

loadFont({family: 'KuaiLe', url: staticFile('fonts/ZCOOLKuaiLe-Regular.ttf'), weight: '400'});

export const SERIF = 'Songti, "Songti SC", serif';
export const SANS = 'Hira, "Hiragino Sans GB", sans-serif';
export const HAND = 'KuaiLe, "ZCOOL KuaiLe", cursive';

export const PALETTE = {
	paper: '#DCD8CE',
	cream: '#F4EFE1',
	amber: '#E9C36B',
	ink: '#1D1812',
	inkSoft: '#4A4237',
};

export const C = {
	cream: '#FFF4DE',
	creamDim: 'rgba(255, 240, 214, 0.62)',
	amber: '#FFC978',
	ink: '#140A04',
};
