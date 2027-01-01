import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App', () => {
  it('renders the hero headline and both CTAs', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Lower cloud bills. Safer, faster releases.');
    expect(screen.getByRole('link', { name: /See Our Offers/ })).toHaveAttribute('href', '#offers');
    expect(screen.getAllByRole('link', { name: 'Book a Free Call' }).length).toBeGreaterThan(0);
  });

  it('shows the two lead offers with a fixed-quote promise and no prices', () => {
    render(<App />);
    const section = document.getElementById('offers')!;
    expect(section.querySelectorAll('article')).toHaveLength(2);
    expect(section).toHaveTextContent('AWS Cost & Security Health Check');
    expect(section).toHaveTextContent('DevOps + Security Pipeline Setup');
    expect(section).toHaveTextContent('Fixed quote within 24 hours');
    expect(section.textContent).not.toMatch(/₹|\$\d/);
  });

  it('preselects the inquiry topic when an offer button is clicked', async () => {
    render(<App />);
    const buttons = screen.getAllByRole('link', { name: /Book a free call/ });
    await userEvent.click(buttons[0]);
    expect(screen.getByLabelText('I am interested in *')).toHaveValue('AWS Cost & Security Health Check');
  });

  it('has a founder section without a personal name', () => {
    render(<App />);
    const section = document.getElementById('founder')!;
    expect(section).toHaveTextContent('DevOps & security engineer');
    expect(section.textContent).not.toMatch(/Darvin|Xavier/i);
  });

  it('lists all nine services', () => {
    render(<App />);
    const section = document.getElementById('services')!;
    expect(section.querySelectorAll('article')).toHaveLength(9);
  });

  it('links to both projects from the section shared by header and footer navigation', () => {
    render(<App />);
    const links = screen.getAllByRole('link', { name: 'Projects' });
    expect(links).toHaveLength(2);
    for (const link of links) expect(link).toHaveAttribute('href', '#projects');
    const projects = document.querySelectorAll('#projects a');
    expect(projects).toHaveLength(2);
    expect(projects[0]).toHaveAttribute('href', 'https://creepooling.jptrader.in/');
    expect(projects[1]).toHaveAttribute('href', 'https://rewinmarketing.jptrader.in/');
  });

  it('renders the tech stack grouped by layer', () => {
    render(<App />);
    const section = document.getElementById('stack')!;
    expect(section.querySelectorAll('.stack > li')).toHaveLength(7);
    expect(screen.getByRole('list', { name: 'QA & Testing tools' })).toHaveTextContent('Playwright');
  });

  it('exposes company contact links', () => {
    render(<App />);
    expect(screen.getAllByRole('link', { name: 'info@porvaxen.com' })[0]).toHaveAttribute('href', 'mailto:info@porvaxen.com');
    expect(screen.getAllByRole('link', { name: '+91 99947 75475' })[0]).toHaveAttribute('href', 'tel:+919994775475');
  });

  it('shows validation errors and does not submit an empty form', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Send Inquiry' }));
    expect(await screen.findByText('Please enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
  });

  it('toggles the mobile menu', async () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: 'Open menu' });
    await userEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
  });
});
