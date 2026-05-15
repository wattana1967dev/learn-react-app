type Props = {
    title: string;
};

export default function AppFooter({title}: Props) {
    return (
        <div>
            <p>{title} Footer</p>
        </div>
    );
}