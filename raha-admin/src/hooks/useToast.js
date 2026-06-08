import { useSelector } from "react-redux"
import ToastActionCreators from "@/store/action-creators/toast"

export const useToast = () => {
  const toastData = useSelector((state) => state.toastData)
  return {
    show: toastData.show,
    title: toastData.title,
    type: toastData.type,
    description: toastData.description,
    toggleToast: ToastActionCreators.toggleToast,
    hideToast: ToastActionCreators.hideToast,
  }
}
