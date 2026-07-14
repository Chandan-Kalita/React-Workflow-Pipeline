
import {Handle, Position} from 'reactflow';

export const BaseNode = ({title, handles, style, children}) => {
    return (<div style={{width: 200, height: 80, border: '1px solid black', ...style}}>
        <div>
            <span>{title}</span>
        </div>
        {children}
        {
            handles.map((handle, i) => {
                return <Handle
                    key={handle.id}
                    {...handle}
                />
            })

        }


    </div>)
}