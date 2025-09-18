import type { ILoginResponse, IRegistrationForm, IRegistrationResponse } from "../types/login";
import axios from "axios";
import { AUTH_FORGOT_URL, AUTH_LOGIN_URL, AUTH_LOGOUT_URL, AUTH_PROFILE_URL, AUTH_REGISTRATION_URL } from "../config/urlapi";
import type { RootState } from "../store";
import { useDispatch, useSelector } from "react-redux";
import { setUser, setLogout, setForgot } from "../store/authentication";

export const useAuthentication = () => {
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.authStore.user);

    const postLogin = async (body: { phone: string; password: string }): Promise<ILoginResponse> => {
        const response = await axios.post<ILoginResponse>(AUTH_LOGIN_URL, body, {
            headers: { "Content-Type": "application/json" },
        });

        const data = response.data;

        if (data.responseCode === "20000") {
            dispatch(setUser(data));
            return data;
        }

        throw new Error(data.responseMessage || "Login gagal");
    };

    const postRegistration = async (body: IRegistrationForm) => {
        try {        
            const response = await axios.post<IRegistrationResponse>(AUTH_REGISTRATION_URL, body, {
                headers: { "Content-Type": "application/json" },
            });

            const data = response.data;

            if (data.responseCode === "20000") {
                return data;
            }

        } catch (error) {
            throw error
        }
    };

    const postLogout = async (token: string) => {
        try {
            await axios.post(AUTH_LOGOUT_URL, {}, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
            });
            dispatch(setLogout());
        } catch (error) {
            throw error
        }
    };

    const getUser = async (token: string) => {
        const response = await axios.get<ILoginResponse>(AUTH_PROFILE_URL, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
        });

        const data = response.data;
        if (data.responseCode === "20000") {
            dispatch(setUser(data));
            return data;
        }
    };

    const postForgotPassword = async (token: string, body: { currentPassword: string; newPassword: string; newPasswordConfirmation: string }): Promise<any>=> {
        try {
            const response = await axios.put(AUTH_FORGOT_URL, body, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
            });
            dispatch(setForgot(response.data));
        } catch (error) {
            throw error
        }
    }

    return { user, postLogin, postRegistration, postLogout, getUser, postForgotPassword };
};
