import { Check } from "lucide-react";
import * as React from "react";
import { cn } from "../../lib/utils";

export interface CheckboxProps {
	checked?: boolean;
	onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
	className?: string;
	"aria-label"?: string;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
	({ checked, onChange, className, "aria-label": ariaLabel }, ref) => {
		return (
			<label className={cn("relative flex items-center cursor-pointer shrink-0", className)}>
				<input
					ref={ref}
					type="checkbox"
					checked={checked}
					onChange={onChange}
					aria-label={ariaLabel}
					className="sr-only"
				/>
				<span
					className={cn(
						"flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-200",
						checked
							? "border-emerald-500 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]"
							: "border-zinc-600 bg-transparent hover:border-zinc-400",
					)}
				>
					<Check
						className={cn(
							"h-3 w-3 stroke-[3] text-zinc-950 transition-all duration-150",
							checked ? "opacity-100 scale-100" : "opacity-0 scale-50",
						)}
					/>
				</span>
			</label>
		);
	},
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
