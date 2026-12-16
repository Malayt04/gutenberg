import { beforeAll, describe, expect, it } from 'vitest';
import {
	createBlock,
	parse,
	serialize,
	switchToBlockType,
} from '@wordpress/blocks';
import { init as initShortcode } from '../index';
import { init as initAudio } from '../../audio';
import { init as initVideo } from '../../video';

beforeAll( () => {
	initAudio();
	initVideo();
	initShortcode();
} );

describe.each( [ 'audio', 'video' ] )( '%s shortcode', ( tag ) => {
	it.each( [
		[ 'autoplay="false" loop="0"', false, false ],
		[ 'autoplay="0" loop="true"', false, true ],
		[ 'autoplay="1" loop="FALSE"', true, false ],
		[ 'autoplay="on" loop="off"', true, true ],
		[ 'autoplay="" loop=""', false, false ],
		[ '', false, false ],
	] )(
		'preserves playback settings for [%s]',
		( settings, autoplay, loop ) => {
			const shortcode = createBlock( 'core/shortcode', {
				text: `[${ tag } src="https://example.org/media" ${ settings }]`,
			} );
			const blocks = switchToBlockType( shortcode, `core/${ tag }` )!;
			const [ block ] = parse( serialize( blocks ) );

			expect( block.name ).toBe( `core/${ tag }` );
			expect( block.attributes ).toMatchObject( { autoplay, loop } );
		}
	);
} );
