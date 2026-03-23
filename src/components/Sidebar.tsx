import { Group, Home, ModeNight, Pages, People, Person, Settings, Storefront } from "@mui/icons-material"
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Switch, type PaletteMode } from "@mui/material"


interface SidebarProps {
  mode: PaletteMode;
  setMode: React.Dispatch<React.SetStateAction<PaletteMode>>;
}

export const Sidebar: React.FC<SidebarProps> = ({mode,setMode}) => {
    return (
        <Box
        flex={1}
        p={2}
        gap={2}
        sx={{display: {xs: "none", sm: "block"},
        width: "240px"
        }}
        >
            <Box
            sx={{ 
                position: "fixed",
                width: "240px"
            }}>
            <List>
                <ListItem disablePadding>
                <ListItemButton component="a" href="#home">
                    <ListItemIcon>
                        <Home />
                    </ListItemIcon>
                    <ListItemText primary="Homepage" />
                </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                <ListItemButton component="a" href="#sample-list">
                    <ListItemIcon>
                        <Pages />
                    </ListItemIcon>
                    <ListItemText primary="Pages" />
                </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                <ListItemButton component="a" href="#sample-list">
                    <ListItemIcon>
                        <Group />
                    </ListItemIcon>
                    <ListItemText primary="Groups" />
                </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                <ListItemButton component="a" href="#sample-list">
                    <ListItemIcon>
                        <Storefront />
                    </ListItemIcon>
                    <ListItemText primary="Marketplace" />
                </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                <ListItemButton component="a" href="#sample-list">
                    <ListItemIcon>
                        <People />
                    </ListItemIcon>
                    <ListItemText primary="Friends" />
                </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                <ListItemButton component="a" href="#sample-list">
                    <ListItemIcon>
                        <Settings />
                    </ListItemIcon>
                    <ListItemText primary="Settings" />
                </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                <ListItemButton component="a" href="#sample-list">
                    <ListItemIcon>
                        <Person />
                    </ListItemIcon>
                    <ListItemText primary="Profile" />
                </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                <ListItemButton component="a" href="#sample-list">
                    <ListItemIcon>
                        <ModeNight />
                    </ListItemIcon>
                    <Switch onChange={() => setMode(mode === "light" ? "dark" : "light")} />
                </ListItemButton>
                </ListItem>
            </List>
            </Box>
        </Box>
    )
}