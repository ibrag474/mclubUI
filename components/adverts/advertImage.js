import React from 'react'
import { deleteAdvertImage } from '../../api/advertsAPI'
import { addAdditionalAdvertImage } from '../../api/advertsAPI'

// add advert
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
        if (this.state.expectedQuantity == this.state.files.length
            && this.state.files.length > 0) {
            this.props.onImagesUpload(this.state.files)
            this.setState({files: [], expectedQuantity: 0})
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

// edit advert
export class ManageImages extends React.Component {
    constructor(props) {
        super(props)
        this.handleImageDelete = this.handleImageDelete.bind(this)
        this.handleImageUploadBtn = this.handleImageUploadBtn.bind(this)
        this.uploadImages = this.uploadImages.bind(this)
        this.state = {
            images: this.props.images, 
            advertid: this.props.advertid,
            showAddImgForm: false
        }
    }

    handleImageUploadBtn() {
        this.setState({showAddImgForm: true})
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

    uploadImages(images) {
        addAdditionalAdvertImage(this.state.advertid, images, (res) => {
            let newImagesList = this.state.images
            console.log(newImagesList)
            newImagesList = newImagesList.concat(images)
            this.setState({images: newImagesList})
        })
    }

    render() {
        return [
            this.state.showAddImgForm ? <AdvertAddAdditionalImgForm onImagesUpload={this.uploadImages}/> : <button onClick={this.handleImageUploadBtn}>Pridėti</button>,
            this.state.images.map((image, index) => {
                return (
                    <div>
                        <img width="200px" src={`data:image/jpeg;base64,${image}`}/>
                        <button onClick={ () =>{this.handleImageDelete(index)} }>Ištrinti</button>
                    </div>
                )
            })
        ]
    }
}

class AdvertAddAdditionalImgForm extends React.Component {
    constructor(props) {
        super(props)
        this.saveImages = this.saveImages.bind(this)
        this.handleImages = this.handleImages.bind(this)
        this.state = {images: []}
    }

    handleImages(images) {
        if (this.state.images != images) {
            this.setState({images: images})
        }
    }

    saveImages() {
        this.props.onImagesUpload(this.state.images)
    }

    render() {
        return (
            <div>
                <AdvertAddImgForm onImagesUpload={this.handleImages}/>
                <button onClick={this.saveImages}>Išsaugoti</button>
            </div>
        )
    }
}