import { useState } from "react";
import { AppContext } from "./AppContextObject";

const AppContextProvider = (props) => {
    const [user, setUser] = useState(null);
    const [showLogin, setShowLogin] = useState(false);
    const [credit, setCredit] = useState(50);

    const value = {
        user, setUser, showLogin, setShowLogin, credit, setCredit
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider
