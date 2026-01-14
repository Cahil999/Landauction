import './globals.css';

export const metadata = {
    title: 'LED Asset Search',
    description: 'Search properties from Legal Execution Department',
}

import { SavedAssetsProvider } from '../context/SavedAssetsContext';

export default function RootLayout({ children }) {
    return (
        <html lang="th">
            <body>
                <SavedAssetsProvider>
                    {children}
                </SavedAssetsProvider>
            </body>
        </html>
    )
}
