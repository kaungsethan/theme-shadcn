"use client"
import { ReactNode } from "react"
import Header from "./Header";
import useThemeStore from "@/store/useThemeStore";


type Props = {
    children: ReactNode;
};

function MainLayout({children}: Props){
  const {isDark} = useThemeStore();
  return (
    <>
    <main className={`bg-background w-full min-h-svh flex items-center p-4 sm:p-6 lg:p-12 ${isDark && "dark"}`}>
        <Header />
        {children}
    </main>
    </>
  )
}

export default MainLayout