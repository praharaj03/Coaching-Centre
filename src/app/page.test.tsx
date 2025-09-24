const { render, screen } = require('@testing-library/react');
const Page = require('./page');

test('hello world!', () => {
	render(<Page />);
	const linkElement = screen.getByText(/hello world/i);
	expect(linkElement).toBeInTheDocument();
});