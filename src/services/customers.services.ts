import { customers } from "@use-stall/host";
import type { UnifiedCustomerType } from "@use-stall/types";
import { get_error_message } from "@/utils";

export const create_customer_service = async (
  data: UnifiedCustomerType,
): Promise<UnifiedCustomerType> => {
  try {
    const res = await customers.create(data);

    return res as UnifiedCustomerType;
  } catch (error: unknown) {
    const message = get_error_message(error);
    console.log(message);
    throw new Error(message);
  }
};

export const update_customer_service = async (
  data: UnifiedCustomerType,
): Promise<UnifiedCustomerType> => {
  try {
    const res = await customers.update(data.id, data);

    return res as UnifiedCustomerType;
  } catch (error: unknown) {
    const message = get_error_message(error);
    console.log(message);
    throw new Error(message);
  }
};

export const delete_customer_service = async (id: string): Promise<void> => {
  try {
    await customers.delete(id);
  } catch (error: unknown) {
    const message = get_error_message(error);
    console.log(message);
    throw new Error(message);
  }
};
