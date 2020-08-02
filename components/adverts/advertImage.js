import React from 'react'
import { deleteAdvertImage } from '../../api/advertsAPI'
import { addAdditionalAdvertImage } from '../../api/advertsAPI'
import { reorderAdvertImages } from '../../api/advertsAPI'
import ArrowLeftIcon from '../../styles/icons/arrowLeftIcon'
import ArrowRightIcon from '../../styles/icons/arrowRightIcon'
import CloseIcon from '../../styles/icons/closeIcon'
import AddIcon from '../../styles/icons/addIcon'

// add advert
class ManageImagesBeforeUpload extends React.Component {
    constructor(props) {
        super(props)
    }

    render() {
        return <div className="imgManagerWrapper">
            {
                this.props.files.map((image, index) => {
                    return <div className="imgWrapper" style={{backgroundImage: `url(data:image/jpeg;base64,${image})`}}>
                        <div className="btnWrapper">
                            <a><ArrowLeftIcon onClick={ () =>{ this.props.onImgReorder(1, index)} } style={{width: "20px", marginRight: "40px"}}/></a>
                            <a><ArrowRightIcon onClick={ () =>{ this.props.onImgReorder(0, index)} } style={{width: "20px", marginRight: "40px"}}/></a>
                            <a><CloseIcon onClick={ () =>{this.props.onImgDelete(index)} } style={{width: "20px"}}/></a>
                        </div>
                    </div>
                })
            }
            <div className="fileInput imgWrapper">
                <AddIcon onClick={() => {}}/>
                <input type="file" multiple onChange={this.props.onImgUpload}/>
            </div>
            <style jsx>{`
                .imgManagerWrapper {
                    float: left;
                    width: 100%;
                }

                .imgWrapper {
                    float: left;
                    width: 98%;
                    height: 40vw;
                    margin: 0px 5px 40px 5px; 
                    background-repeat: no-repeat;
                    background-size: cover; 
                    border-radius: 15px;
                }

                .btnWrapper {
                    position: relative;
                    top: 41.5vw;
                    width: 140px;
                    margin: 0 auto;
                }

                .fileInput {
                    position: relative;
                    background: #e0eaeb;
                }

                .fileInput > input {
                    width: 100%;
                    height: 100%;
                    opacity: 0;
                    z-index: 2;
                }

                @media only screen and (min-width: 768px) {
                    .imgWrapper {
                        width: 24%;
                        height: 160px;
                        min-width: 220px;               
                    }

                    .btnWrapper {
                        top: 170px;
                    }
                }
            `}</style>
        </div>
    }
}

export class AdvertAddImgForm extends React.Component {
    constructor(props) {
        super(props)
        this.handleFileSelection = this.handleFileSelection.bind(this)
        this.handleImgReorder = this.handleImgReorder.bind(this)
        this.handleImageDelete = this.handleImageDelete.bind(this)
        this.state = { files: [], expectedQuantity: 0 }
    }

    handleFileSelection(e) {
        let upload = e.currentTarget.files
        let invalid = false
        Array.from(upload).forEach(file => {
            if (file.type !== "image/jpeg") invalid = true
        })
        if (!invalid) {
            this.setState({expectedQuantity: this.state.files.length + upload.length})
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

    handleImgReorder(direction, imgIndex) {
        let files = this.state.files, tmp
        if (direction == 1 && imgIndex > 0) {
            tmp = files[imgIndex]
            files[imgIndex] = files[imgIndex - 1]
            files[imgIndex - 1] = tmp
            this.setState({files: files})
        } else if (direction == 0 && imgIndex < (this.state.files.length - 1)) {
            tmp = files[imgIndex]
            files[imgIndex] = files[imgIndex + 1]
            files[imgIndex + 1] = tmp
            this.setState({files: files})
        }
    }

    handleImageDelete(imgIndex) {
        const newFileList = this.state.files.filter((file, index) => index != imgIndex)
        this.setState({files: newFileList, expectedQuantity: this.state.expectedQuantity - 1})
    }

    componentDidUpdate() {
        if (this.state.expectedQuantity == this.state.files.length) {
            this.props.onImagesUpload(this.state.files)
        }
    }

    render() {
        return (
            <div style={{float: "left", width: "100%", marginTop: "20px"}}>
                <label style={{float: "left", width: "100%", marginBottom: "10px"}}>Įkelkite nuotraukas(iki JPEG/JPG 8 nuotraukų.):</label>
                <ManageImagesBeforeUpload files={this.state.files} onImgUpload={this.handleFileSelection} onImgReorder={this.handleImgReorder} onImgDelete={this.handleImageDelete} />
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
        this.handleImgReorder = this.handleImgReorder.bind(this)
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
        if (images.length > 0) {
            addAdditionalAdvertImage(this.state.advertid, images, (err, res) => {
                if (!err) {
                    let newImagesList = this.state.images
                    newImagesList = newImagesList.concat(images)
                    this.setState({images: newImagesList})
                } else {
                    alert(res)
                }
            })
        }
    }

    handleImgReorder(direction, imgIndex) {
        function send(context, order) {
            let imagesCopy = context.state.images
            reorderAdvertImages(context.state.advertid, order, (res) => {
                let temp
                for (let key in order) {
                    temp = imagesCopy[key]
                    imagesCopy[key] = imagesCopy[order[key]]
                    imagesCopy[order[key]] = temp
                }
                context.setState({images: imagesCopy})
            })
        }
        let order = new Object
        if (direction == 1) {
            if (imgIndex > 0) {
                order[imgIndex] = imgIndex - 1
                send(this, order)
            }
        } else if (direction == 0) {
            if (imgIndex < this.state.images.length) {
                order[imgIndex] = imgIndex + 1
                send(this, order)
            }
        }
    }

    render() {
        return [
            this.state.showAddImgForm ? <AdvertAddAdditionalImgForm onImagesUpload={this.uploadImages}/> : <button onClick={this.handleImageUploadBtn}>Pridėti</button>,
            this.state.images.map((image, index) => {
                return (
                    <div>
                        <img width="200px" src={`data:image/jpeg;base64,${image}`}/>
                        <button onClick={ () =>{this.handleImgReorder(1, index)} }>Pirmyn</button>
                        <button onClick={ () =>{this.handleImgReorder(0, index)} }>Atgal</button>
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
        const images = this.state.images
        this.setState({ images: [] })

        this.props.onImagesUpload(images)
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