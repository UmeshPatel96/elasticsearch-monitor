import { useEffect } from 'react';
import { toast } from 'react-toastify'
const ToastComponent = ({ message, type }) => {
    useEffect(() => {
        if (message && type) {
            const options = {
                hideProgressBar: true, //----------- Hide the progress bar
                autoClose: 3000, // ----------------Auto-close after 3 seconds
                closeOnClick: true, //-------------- Close on click
                pauseOnHover: true, // --------------Pause on hover
                draggable: true, // -------------------Allow dragging to dismiss
                pauseOnFocusLoss: false, // ------------Do not pause on focus loss
            };
            switch (type) {
                case 'success':
                    toast.success(message, options);
                    break;
                case 'error':
                    toast.error(message, options);
                    break;
                case 'info':
                    toast.info(message, options);
                    break;
                case 'warn':
                    toast.warn(message, options);
                    break;
                default:
                    break;
            }
        }
    }, [message, type]);

    return null;
};

export default ToastComponent;