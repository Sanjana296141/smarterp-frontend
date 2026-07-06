import { createContext, useContext, useState } from "react";

const CompanyContext = createContext();

export function CompanyProvider({ children }) {

    const [company, setCompany] = useState(null);

    return (

        <CompanyContext.Provider

            value={{

                company,

                setCompany,

            }}

        >

            {children}

        </CompanyContext.Provider>

    );

}

export function useCompany() {

    return useContext(CompanyContext);

}