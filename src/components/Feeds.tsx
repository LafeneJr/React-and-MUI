import { Box } from "@mui/material"
import Posts from "./post"


export const Feeds: React.FC = () => {
    return (
        <Box
        flex={4}
        p={2}
        >
            <Posts />
            <Posts />
            <Posts />
            <Posts />
            <Posts />
            <Posts />
            <Posts />
        </Box>
    )
}