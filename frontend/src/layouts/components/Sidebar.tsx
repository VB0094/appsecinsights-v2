import { Box, Typography } from "@mui/material";

export default function Sidebar() {
    return (
        <Box
            sx={{
                width: 250,
                backgroundColor: "#1E293B",
                color: "white",
                p: 3,
            }}
        >
            <Typography variant="h6">
                APPSECINSIGHTS
            </Typography>
        </Box>
    );
}