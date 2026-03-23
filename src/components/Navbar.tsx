import { styled } from "@mui/material/styles";
import { Mail, Notifications, Pets } from "@mui/icons-material";
import { AppBar, Avatar, Badge, Box, InputBase, Menu, MenuItem, Toolbar, Typography } from "@mui/material"
import { useState } from "react";
import scan from '../assets/scan.jpg';

const StyledToolbar = styled(Toolbar)({
    display: "flex",
    justifyContent: "space-between",
});

const Search = styled("div")(({ theme }) => ({
    backgroundColor: "white",
    padding: "0, 10px",
    borderRadius: theme.shape.borderRadius,
    width: "40%"

}));

const Icons = styled(Box)(({ theme }) => ({
    display: "none",
    alignItems: "center",
    gap: "20px",
    [theme.breakpoints.up("sm")]:{
        display: "flex"
    }
}));

const UserBox = styled(Box)(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    [theme.breakpoints.up("sm")]:{
        display: "none"
    }
}));

export const Navbar: React.FC = () => {

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <AppBar position="sticky">
            <StyledToolbar>
                <Typography variant="h5" sx={{ display: {xs: "none", sm: "block"}}}>
                    ChatBook
                </Typography>
                <Pets sx={{ display: {xs: "block", sm: "none"}}}/>
                <Search><InputBase placeholder="search..." /></Search>
                <Icons>
                <Badge badgeContent={4} color="error">
                    <Mail />
                </Badge>
                <Badge badgeContent={12} color="error">
                    <Notifications />
                </Badge>
                <Avatar
                src={scan} alt="My Avatar"
                onClick={handleClick}
                />
                </Icons>
                <UserBox onClick={handleClick}>
                    <Avatar sx={{width:30, height:30}}
                    src={scan} alt="My Avatar" />
                    <Typography component="span" variant="body1">
                         John
                    </Typography>
                </UserBox>
            </StyledToolbar>
            <Menu
            id="demo-positioned-menu"
            aria-labelledby="demo-positioned-button"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{
            vertical: 'top',
            horizontal: 'right',
        }}
            transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
            }}
        >
            <MenuItem onClick={handleClose}>Profile</MenuItem>
            <MenuItem onClick={handleClose}>My account</MenuItem>
            <MenuItem onClick={handleClose}>Logout</MenuItem>
            </Menu>
        </AppBar>
    )
}