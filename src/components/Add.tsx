import { AddBox } from '@mui/icons-material'
import { Fab, Tooltip } from '@mui/material'

export const Add = () => {
    return (
        <>
        <Tooltip
        title="Add"
        sx={{
            position:"fixed",
            bottom:20,
            left:{ xs: "calc(50% - 25px)", md: 30},
        }}>
            <Fab color='primary' aria-label='add'>
                <AddBox />
            </Fab>
        </Tooltip>
        </>
    )
}
