import { defineField, defineType } from 'sanity';

export const technologiesType = defineType({
	name: 'technologies',
	title: 'Technologies',
	type: 'document',
	fields: [
		defineField({
			name: 'name',
			title: 'Name',
			type: 'string',
			validation: (rule) => rule.required()
		}),
		defineField({
			name: 'logo',
			title: 'Logo',
			type: 'image',
			options: {
				hotspot: true
			}
		}),
		defineField({
			name: 'url',
			title: 'URL',
			type: 'url',
			description: 'Official website or documentation URL for this technology'
		})
	]
});