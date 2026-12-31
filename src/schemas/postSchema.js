import * as yup from "yup";
import {
    MAX_REPORT_DESCRIPTION_LENGTH,
    REPORT_REASON_VALUES,
} from "@/constants/post";

export const reportPostSchema = yup.object({
    reason: yup
        .string()
        .required("Please select a reason")
        .oneOf(REPORT_REASON_VALUES, "The selected reason is invalid."),
    description: yup
        .string()
        .trim()
        .max(
            MAX_REPORT_DESCRIPTION_LENGTH,
            `Description must not be greater than ${MAX_REPORT_DESCRIPTION_LENGTH} characters.`
        ),
});
