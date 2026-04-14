"use client";

import Backtotop from '@/shared/layouts-components/backtotop/backtotop';
import Footer from '@/shared/layouts-components/footer/footer';
import Header from '@/shared/layouts-components/header/header';
import Sidebar from '@/shared/layouts-components/sidebar/sidebar';
import Switcher from '@/shared/layouts-components/switcher/switcher';
import AuthGuard from './AuthGuard';
import { RoleProvider } from '@/shared/layouts-components/contextapi';

export default function Layout({ children }) {

    return (
        <RoleProvider>
            <AuthGuard>
                <Switcher />
                <div className="page">
                    <Header />
                    <Sidebar />
                    <div className="main-content app-content">
                        <div className="container-fluid">{children}</div>
                    </div>
                    <Footer />
                </div>
                <Backtotop />
            </AuthGuard>
        </RoleProvider>
    );
}