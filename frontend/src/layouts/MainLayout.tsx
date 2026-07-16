import { Box } from "@mui/material";

import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";

type Props = {
    children: React.ReactNode;
};

export default function MainLayout({ children }: Props) {
    return (
        <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar />

            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <TopBar />

                <Box
                    component="main"
                    sx={{
                        flex: 1,
                        p: 3,
                        backgroundColor: "#f5f5f5",
                    }}
                >
                    {children}
                </Box>
            </Box>
        </Box>
    );
}