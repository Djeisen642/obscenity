import { RegExpMatcher } from '../../src/matcher/regexp/RegExpMatcher';
import { englishDataset, englishRecommendedTransformers } from '../../src/preset/english';

const matcher = new RegExpMatcher({ ...englishDataset.build(), ...englishRecommendedTransformers });

describe('englishDataset', () => {
	it.each([
		'human trafficking',
		'a trafficker',
		'a feckless plan',
		'to maffick in the streets',
		'a mishit ball',
		'shittim wood',
		'the shittah tree',
		'a niggardly sum',
		'flame retardant',
		'growth retardation',
		'an engine retarder',
		'retarding the spark',
		'a boongary in the canopy',
		'a nebbich',
		'Fagus sylvatica',
		'Mr. Fagan',
	])('does not match %p', (text) => {
		expect(matcher.hasMatch(text)).toBe(false);
	});

	it.each(['fuck', 'shit', 'nigger', 'retard', 'boonga', 'bitch', 'fag'])('still matches %p', (text) => {
		expect(matcher.hasMatch(text)).toBe(true);
	});
});
