import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Interactive Wall Calendar',
    description: 'A beautiful, interactive calendar component with date range selection and notes',
    viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="bg-gray-50">{children}</body>
        </html>
    );
}
