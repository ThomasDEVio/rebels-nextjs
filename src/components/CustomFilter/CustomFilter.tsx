import * as React from "react";
import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import Menu, { MenuProps } from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Checkbox from "@mui/material/Checkbox";
import filter from "/public/assets/images/filter.png";
import Image from "next/image";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

const StyledMenu = styled((props: MenuProps) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "right",
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiBackdrop-root": {
    background: "rgb(0,0,0,0.5)",
  },
  "& .MuiPaper-root": {
    background: `#333333`,
    borderRadius: 6,
    marginTop: theme.spacing(1),
    minWidth: 180,
    boxShadow: "0px 0px 2px 1px rgba(0, 0, 0, 0.11)",
    "& .MuiMenu-list": {
      padding: "4px 0",
    },
  },
}));

const CustomFilter = (props: any) => {
  const { menuList, setMenuList } = props;

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleChecked = (item: any, index: any) => {
    const res = menuList.map((menu: any, idx: any) => {
      return index === idx ? { ...menu, isCheck: !menu.isCheck } : menu;
    });
    console.log(res)

    setMenuList([...res]);
  };

  return (
    <Box sx={{}}>
      <Button
        id="demo-customized-button"
        aria-controls={open ? "demo-customized-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        variant="contained"
        disableElevation
        onClick={handleClick}
        sx={{
          display: `flex`,
          alignItems: `center`,
          background: `#333333`,
          borderRadius: `5px`,
          border: `none`,
          padding: `8px 14px`,
          gap: `4px`,
          "&:hover": {
            background: `#333333`,
          },
        }}
      >
        <Image width={16} height={15} src={filter} alt="Filter" />

        <Typography
          sx={{
            fontFamily: "Montserrat",
            fontWeight: 400,
            fontSize: `12px`,
            color: `#FFC000`,
            textTransform: `none`,
          }}
        >
          Filter
        </Typography>
      </Button>
      <StyledMenu
        id="demo-customized-menu"
        MenuListProps={{
          "aria-labelledby": "demo-customized-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginLeft: {
            xs: "55px",
          },
          "& .MuiBackdrop-root": {
            background: { ss: "rgb(0,0,0,0.5)", xs: "rgb(0,0,0,0)" },
          },
          "& .MuiPaper-root": {
            marginLeft: `53px`,
            marginTop: {
              sm: 0,
              ss: `-120px`,
            },
          },
        }}
      >
        <MenuItem
          disableRipple
          sx={{
            color: `#FFC000`,
            fontFamily: "Montserrat",
            fontWeight: 700,
            fontSize: `15px`,
            textTransform: `uppercase`,
          }}
        >
          filter by project
        </MenuItem>
        {menuList.map((item: any, idx: any) => {
          return (
            <MenuItem disableRipple key={idx} onClick={() => handleChecked(item, idx)}>
              <Checkbox
                {...label}
                checked={item.isCheck}
                sx={{
                  color: `#FFC000`,
                  padding: 0,
                  paddingRight: `8px`,
                  "&.Mui-checked": {
                    color: `#FFC000`,
                  },
                }}
              />
              <Typography
                sx={{
                  fontFamily: "Montserrat",
                  fontWeight: 400,
                  fontSize: `14px`,
                  color: `white`,
                  textTransform: `capitalize`,
                }}
              >
                {item.name}
              </Typography>
            </MenuItem>
          );
        })}
      </StyledMenu>
    </Box>
  );
};
export default CustomFilter;
