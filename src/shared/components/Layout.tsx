// Layout.tsx (Modificado)
import React, { JSX } from "react";
import logo from "../../assets/logo.png"
import user from "../../assets/user.png"
import { MdDarkMode, MdOutlineDarkMode } from "react-icons/md";
import { MdLightMode, MdOutlineLightMode } from "react-icons/md";

// Nota: Las interfaces Props y SubMenuItem no se usan en el Layout pero se mantienen por contexto.

interface barProps {
    onSelect: (item: string) => void; // ⬅️ Esta función es crucial
    selectedItem: string;
    children?: React.ReactNode;
    onProjectAdded: (project: any) => void;
}

export const Layout: React.FC<barProps> = ({
    onSelect,
    selectedItem, // Lo usaremos para resaltar el item activo (opcional)
    children,
    onProjectAdded
}) => {
    
    // Función de ayuda para obtener la clase de estilo (resaltar el ítem activo)
    const getLinkClass = (itemName: string) => (
        `cursor-pointer hover:text-blue-700 transition duration-150 
        ${selectedItem === itemName ? 'text-blue-600 font-bold border-b-2 border-blue-600' : 'text-gray-600'}`
    );

    return (
        <>
        <header className="relative top-0 w-full h-20 border-b-2 bg-amber-300 px-10">
            <div className="w-full h-full flex justify-between items-center">
                <div className=" flex items-center">
                    <img src={logo} alt="ventu logo" />
                </div>
                
                {/* ⬅️ Menú de Navegación: Añadir onClick y usar onSelect */}
                <div className="flex flex-row">
                    <ul className="flex gap-4">
                        <li 
                            className={getLinkClass('Home')}
                            onClick={() => onSelect('Home')} // ⬅️ Al hacer clic, llama a onSelect
                        >
                            Home
                        </li>
                        <li 
                            className={getLinkClass('Dashboard')}
                            // Suponiendo que Dashboard navega a /main/dashboard (o una ruta que resuelve a "Dashboard")
                            onClick={() => onSelect('Dashboard')} 
                        >
                            Dashboard
                        </li>
                        <li 
                            className={getLinkClass('Ventas a Plazos')}
                            onClick={() => onSelect('sale-receivable')}
                        >
                            Ventas a Plazos
                        </li>
                    </ul>
                </div>

                <div className="flex items-center gap-5">
                <img src={user} alt="" className="w-[40px] h-[40px] rounded-full" />
                <MdDarkMode/>
                </div>
            </div>
        </header>
        <div>{children}</div>
        </>
    )
}
// export const Layout ... (se mantiene igual)