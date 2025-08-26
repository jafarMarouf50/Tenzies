export default function Die(props) {
    return (
        <div className="col-3 col-sm-2">
            <button
                className={`btn ${props.isHeld ? 'btn-primary' : 'btn-outline-dark'} rounded-3 shadow-sm' +
                ' w-100' +
                ' py-3' +
                ' fs-5 `}
                style={{minWidth: "60px", minHeight: "60px"}}
                onClick={props.hold}
            >
                {props.value}
            </button>
        </div>
    )
}