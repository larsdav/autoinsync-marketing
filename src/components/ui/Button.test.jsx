import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/preact';
import userEvent from '@testing-library/user-event';
import Button from './Button';

describe('Button', () => {
    it('renders its children', () => {
        render(<Button>Click me</Button>);
        expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument();
    });

    it('defaults to type="button"', () => {
        render(<Button>Submit</Button>);
        expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
    });

    it('accepts a custom type', () => {
        render(<Button type="submit">Submit</Button>);
        expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
    });

    it('calls onClick when clicked', () => {
        const onClick = vi.fn();
        render(<Button onClick={onClick}>Click</Button>);
        fireEvent.click(screen.getByRole('button'));
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('does not call onClick when disabled', async () => {
        const onClick = vi.fn();
        const user = userEvent.setup();
        render(
            <Button onClick={onClick} disabled>
                Click
            </Button>
        );
        await user.click(screen.getByRole('button'));
        expect(onClick).not.toHaveBeenCalled();
    });

    it('passes the disabled attribute to the button element', () => {
        render(<Button disabled>Disabled</Button>);
        expect(screen.getByRole('button')).toBeDisabled();
    });

    describe('variants', () => {
        it.each([
            ['primary', 'bg-[#1A73BC]'],
            ['secondary', 'bg-gray-100'],
            ['outline', 'border'],
            ['ghost', 'bg-transparent'],
            ['danger', 'bg-red-600'],
        ])('applies the %s variant class', (variant, expectedClass) => {
            render(<Button variant={variant}>Btn</Button>);
            expect(screen.getByRole('button').className).toContain(expectedClass);
        });

        it('defaults to the primary variant', () => {
            render(<Button>Btn</Button>);
            expect(screen.getByRole('button').className).toContain('bg-[#1A73BC]');
        });
    });

    describe('sizes', () => {
        it.each([
            ['sm', 'h-8'],
            ['md', 'h-10'],
            ['lg', 'h-12'],
            ['icon', 'h-10 w-10'],
        ])('applies the %s size class', (size, expectedClass) => {
            render(<Button size={size}>Btn</Button>);
            const classes = screen.getByRole('button').className;
            for (const cls of expectedClass.split(' ')) {
                expect(classes).toContain(cls);
            }
        });

        it('defaults to the md size', () => {
            render(<Button>Btn</Button>);
            expect(screen.getByRole('button').className).toContain('h-10');
        });
    });

    it('merges a custom className', () => {
        render(<Button className="my-custom-class">Btn</Button>);
        expect(screen.getByRole('button').className).toContain('my-custom-class');
    });

    it('passes through extra props (e.g. aria-label)', () => {
        render(<Button aria-label="Close dialog">×</Button>);
        expect(screen.getByRole('button', { name: 'Close dialog' })).toBeInTheDocument();
    });
});
