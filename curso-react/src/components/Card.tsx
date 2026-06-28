import { Children, ReactNode } from "react";

type Props = {
    children?: ReactNode;
    nome: string;
    autor?: string;
}

export const Card = ({children, nome, autor}: Props) => {
    return(
        <div className="w-96 border-2 border-red-600 p-3">
            <h3 className="text-3xl text-center italic">"{nome}"</h3>
            {autor && 
                <>
                    <p className="text-right text-sm">- {autor ?? "Autor desconhecido"}</p>
                </> 
            }

            {!autor && 
                <p className="text-right text-sm">- Autor desconhecido</p>
            }
        </div>
    );
} 