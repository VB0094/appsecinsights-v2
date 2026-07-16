import { AppBar, Toolbar, Typography } from "@mui/material";

export default function TopBar() {
    return (
        <AppBar
            position="static"
            elevation={0}
        >
            <Toolbar>
                <Typography variant="h6">
                    Dashboard
                </Typography>
            </Toolbar>
        </AppBar>
    );
}