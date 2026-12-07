// import {redirect} from "next/navigation";
import type { LoginFormValues } from "../schemas/login.schema";

type LoginResult =
  | {
      success: true;
      message: string;
    }
  | {
      success: false;
      message: string;
    };

// Temporary credentials for local development only.
const DEMO_CREDENTIALS = {
  identifier: "demo@soumtech.com",
  password: "SoumTech@123",
};

export async function loginService(
  values: LoginFormValues,
): Promise<LoginResult> {
  const identifier = values.identifier.trim().toLowerCase();

  const isValidCredentials =
    identifier === DEMO_CREDENTIALS.identifier &&
    values.password === DEMO_CREDENTIALS.password;

  if (!isValidCredentials) {
    return {
      success: false,
      message: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
    };
  }

  return {
    success: true,
    message: "تم التحقق من بيانات الدخول بنجاح",
  };
  // redirect('/')
}
