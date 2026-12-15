interface A4Props {
    multiple?: boolean;
    children: React.ReactNode;
}

function A4({ children, multiple = false }: A4Props) {
    return (
        <div className={`px-4 sm:px-8 print:px-8 py-4 w-full max-w-[210mm] ${multiple ? '' : 'sm:min-h-[297mm]'} bg-cv-paper mx-auto flex flex-col print:w-[210mm] print:h-[297mm] print:min-h-0 print:mx-0 print:shadow-none shadow-lg`}>
            {children}
        </div>
    );
}

export default A4;
