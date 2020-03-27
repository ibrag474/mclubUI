import React from 'react'
import { deleteAdvertImage } from '../../api/advertsAPI'

export class AdvertAddImgForm extends React.Component {
    constructor(props) {
        super(props)
        this.handleFileSelection = this.handleFileSelection.bind(this)
        this.state = { files: [], expectedQuantity: 0 }
    }

    handleFileSelection(e) {
        const upload = e.currentTarget.files
        let invalid = false
        Array.from(upload).forEach(file => {
            if (file.type !== "image/jpeg") invalid = true
        })
        if (!invalid) {
            this.setState({expectedQuantity: upload.length})
            for (let i = 0; i < upload.length; i++) {
                const reader = new FileReader
                reader.readAsDataURL(upload[i])
                const _this = this
                reader.onload = function () {
                    let files = _this.state.files
                    files.push(reader.result.split(',')[1])
                    _this.setState({files: files})
                }
            }
        } else {
            alert("Neteisingas failo formatas!")
        }
    }

    componentDidUpdate() {
        if (this.state.expectedQuantity == this.state.files.length) {
            this.props.onImagesUpload(this.state.files)
        }
    }

    render() {
        return (
            <div>
                <input type="file" multiple onChange={this.handleFileSelection}/>
            </div>
        )
    }
}

export class ManageImages extends React.Component {
    constructor(props) {
        super(props)
        this.handleImageDelete = this.handleImageDelete.bind(this)
        this.state = {images: this.props.images, advertid: this.props.advertid}
    }

    handleImageDelete(imgIndex) {
        deleteAdvertImage(this.state.advertid, imgIndex, (res) => {
            let newImagesList = []
            for (let i = 0; i < this.state.images.length; i++) {
                if (i != imgIndex) {
                    newImagesList.push(this.state.images[i])
                }
            }
            this.setState({images: newImagesList})
        })
    }

    render() {
        return this.state.images.map((image, index) => {
            return (
                <div>
                    <img width="200px" src={`data:image/jpeg;base64,${image}`}/>
                    <button onClick={ () =>{this.handleImageDelete(index)} }>Ištrinti</button>
                </div>
            )
        })
    }
}