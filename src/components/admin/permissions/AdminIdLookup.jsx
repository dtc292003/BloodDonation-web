// Khối giao diện AdminIdLookup: nhận dữ liệu và callback từ hook/trang, không gọi API trực tiếp.
import { validId } from "../../../utils/adminRules.js";
import { Button } from "../ui/Button.jsx";
import { inputClass } from "../ui/formStyles.js";
export function AdminIdLookup({ userId, value, setValue, setTarget }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (validId(value) && String(value) !== String(userId)) {
          setTarget(Number(value));
        }
      }}
      className="flex flex-wrap items-end gap-2"
    >
      <label className="text-sm">
        ID tài khoản ADMIN
        <input
          className={`${inputClass} mt-1`}
          inputMode="numeric"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setTarget(null);
          }}
        />
      </label>
      <Button
        type="submit"
        disabled={!validId(value) || String(value) === String(userId)}
      >
        Xem quyền
      </Button>
    </form>
  );
}
