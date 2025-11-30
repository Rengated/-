import Input from "rsuite/Input";
import type { FC } from "react";

interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
}

export const SearchInput: FC<SearchInputProps> = (props) => {
    return (
        <Input placeholder="Search studies..." {...props} />
    )
}
