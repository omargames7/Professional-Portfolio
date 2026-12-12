// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Omar Bahnasi | Portfolio';
export const SITE_DESCRIPTION = 'Professional portfolio of Omar Bahnasi, an Immersive Software Engineering student.';

export const PORTFOLIO_SECTIONS = [
	{ number: '01', name: 'Learn More', href: '/learn-more/', color: '#df664e' },
	{ number: '02', name: 'What I Learned From Others', href: '/what-i-learned/', color: '#4e8cd9' },
	{ number: '03', name: 'Professional and Industry', href: '/professional-industry/', color: '#f2c94c' },
	{ number: '04', name: 'Beyond the Classroom', href: '/beyond-classroom/', color: '#42bd82' },
	{ number: '05', name: 'How I Developed This Year', href: '/development/', color: '#df68a9' },
	{ number: '06', name: 'Where Am I Going Next?', href: '/next-steps/', color: '#f2994a' },
] as const;
