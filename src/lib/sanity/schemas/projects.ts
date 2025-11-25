import { defineField, defineType } from 'sanity';

export const projectsType = defineType({
	name: 'projects',
	title: 'Projects',
	type: 'document',
	fields: [
		defineField({
			name: 'title',
			title: 'Title',
			type: 'string',
			validation: (rule) => rule.required()
		}),
		defineField({
			name: 'slug',
			title: 'Slug',
			type: 'slug',
			options: {
				source: 'title',
				maxLength: 96
			},
			validation: (rule) => rule.required()
		}),
		defineField({
			name: 'featuredImage',
			title: 'Featured Image',
			type: 'image',
			options: {
				hotspot: true
			}
		}),
		defineField({
			name: 'description',
			title: 'Description',
			type: 'text',
			validation: (rule) => rule.required()
		}),
		defineField({
			name: 'url',
			title: 'Project URL',
			type: 'url',
			validation: (rule) =>
				rule.required().uri({
					scheme: ['http', 'https']
				})
		}),
		defineField({
			name: 'content',
			title: 'Content',
			type: 'markdown',
			validation: (rule) => rule.required()
		}),
		defineField({
			name: 'publishedAt',
			title: 'Published At',
			type: 'datetime',
			validation: (rule) => rule.required()
		}),
		defineField({
			name: 'technologies',
			title: 'Technologies',
			type: 'array',
			of: [{ type: 'reference', to: [{ type: 'technologies' }] }],
			description: 'Technologies used in this project'
		})
	]
});
