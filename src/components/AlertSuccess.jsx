import React from "react";
import Alert from "@material-ui/lab/Alert";
import Snackbar from "@material-ui/core/Snackbar";
import { withStyles } from '@material-ui/core/styles';

const CustomAlert = withStyles({
  root: {
    backgroundColor: '#d4ece7',
    '& .MuiAlert-message': {
      backgroundColor: '#d4ece7',
      color: 'ff644f',
  },'& .MuiAlert-standardSuccess': {
        backgroundColor: '#d4ece7',
      },
}})(Snackbar);

const AlertSuccess = ({open, onClose, message, vertical, horizontal}) => {
    
  return (
    <CustomAlert
      open={open}
      autoHideDuration={3000}
      onClose={onClose}
      anchorOrigin={{ vertical, horizontal }}>
      <Alert severity='success' color='success'>{message}</Alert>
    </CustomAlert>
  );
};

export default AlertSuccess;
