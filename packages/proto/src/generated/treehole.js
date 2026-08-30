/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-mixed-operators, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
import $protobuf from "protobufjs/minimal.js";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;
const $Object = $util.global.Object, $undefined = $util.global.undefined, $Error = $util.global.Error, $RangeError = $util.global.RangeError, $TypeError = $util.global.TypeError, $String = $util.global.String, $Array = $util.global.Array;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const model = $root.model = (() => {

    /**
     * Namespace model.
     * @exports model
     * @namespace
     */
    const model = {};

    model.EmptyRequest = (function() {

        /**
         * Properties of an EmptyRequest.
         * @typedef {Object} model.EmptyRequest.$Properties
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an EmptyRequest.
         * @memberof model
         * @interface IEmptyRequest
         * @augments model.EmptyRequest.$Properties
         * @deprecated Use model.EmptyRequest.$Properties instead.
         */

        /**
         * Shape of an EmptyRequest.
         * @typedef {model.EmptyRequest.$Properties} model.EmptyRequest.$Shape
         */

        /**
         * Constructs a new EmptyRequest.
         * @memberof model
         * @classdesc Represents an EmptyRequest.
         * @constructor
         * @param {model.EmptyRequest.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const EmptyRequest = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Creates a new EmptyRequest instance using the specified properties.
         * @function create
         * @memberof model.EmptyRequest
         * @static
         * @param {model.EmptyRequest.$Properties=} [properties] Properties to set
         * @returns {model.EmptyRequest} EmptyRequest instance
         * @type {{
         *   (properties: model.EmptyRequest.$Shape): model.EmptyRequest & model.EmptyRequest.$Shape;
         *   (properties?: model.EmptyRequest.$Properties): model.EmptyRequest;
         * }}
         */
        EmptyRequest.create = function(properties) {
            return new EmptyRequest(properties);
        };

        /**
         * Encodes the specified EmptyRequest message. Does not implicitly {@link model.EmptyRequest.verify|verify} messages.
         * @function encode
         * @memberof model.EmptyRequest
         * @static
         * @param {model.EmptyRequest.$Properties} message EmptyRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        EmptyRequest.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified EmptyRequest message, length delimited. Does not implicitly {@link model.EmptyRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.EmptyRequest
         * @static
         * @param {model.EmptyRequest.$Properties} message EmptyRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        EmptyRequest.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an EmptyRequest message from the specified reader or buffer.
         * @function decode
         * @memberof model.EmptyRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.EmptyRequest & model.EmptyRequest.$Shape} EmptyRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        EmptyRequest.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.model.EmptyRequest();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                reader.skipType(tag & 7, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes an EmptyRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.EmptyRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.EmptyRequest & model.EmptyRequest.$Shape} EmptyRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        EmptyRequest.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an EmptyRequest message.
         * @function verify
         * @memberof model.EmptyRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        EmptyRequest.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            return null;
        };

        /**
         * Creates an EmptyRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.EmptyRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.EmptyRequest} EmptyRequest
         */
        EmptyRequest.fromObject = function (object, _depth) {
            if (object instanceof $root.model.EmptyRequest)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.EmptyRequest: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            return new $root.model.EmptyRequest();
        };

        /**
         * Creates a plain object from an EmptyRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.EmptyRequest
         * @static
         * @param {model.EmptyRequest} message EmptyRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        EmptyRequest.toObject = function () {
            return {};
        };

        /**
         * Converts this EmptyRequest to JSON.
         * @function toJSON
         * @memberof model.EmptyRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        EmptyRequest.prototype.toJSON = function() {
            return EmptyRequest.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for EmptyRequest
         * @function getTypeUrl
         * @memberof model.EmptyRequest
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        EmptyRequest.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.EmptyRequest";
        };

        return EmptyRequest;
    })();

    /**
     * OAuthLoginChannel enum.
     * @name model.OAuthLoginChannel
     * @enum {number}
     * @property {number} LOGINWITHJACCOUNT=0 LOGINWITHJACCOUNT value
     * @property {number} LOGINWITHSJTUMAIL=1 LOGINWITHSJTUMAIL value
     */
    model.OAuthLoginChannel = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "LOGINWITHJACCOUNT"] = 0;
        values[valuesById[1] = "LOGINWITHSJTUMAIL"] = 1;
        return values;
    })();

    /**
     * LoginSource enum.
     * @name model.LoginSource
     * @enum {number}
     * @property {number} LOGINSOURCEIOS=0 LOGINSOURCEIOS value
     * @property {number} LOGINSOURCEANDROID=1 LOGINSOURCEANDROID value
     * @property {number} LOGINSOURCEWEB=2 LOGINSOURCEWEB value
     */
    model.LoginSource = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "LOGINSOURCEIOS"] = 0;
        values[valuesById[1] = "LOGINSOURCEANDROID"] = 1;
        values[valuesById[2] = "LOGINSOURCEWEB"] = 2;
        return values;
    })();

    /**
     * WebSource enum.
     * @name model.WebSource
     * @enum {number}
     * @property {number} WEBSOURCELOCALHOST=0 WEBSOURCELOCALHOST value
     * @property {number} WEBSOURCEDEVSERVER=1 WEBSOURCEDEVSERVER value
     * @property {number} WEBSOURCEPRODSERVER=2 WEBSOURCEPRODSERVER value
     */
    model.WebSource = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "WEBSOURCELOCALHOST"] = 0;
        values[valuesById[1] = "WEBSOURCEDEVSERVER"] = 1;
        values[valuesById[2] = "WEBSOURCEPRODSERVER"] = 2;
        return values;
    })();

    model.OAuthConfigRequest = (function() {

        /**
         * Properties of a OAuthConfigRequest.
         * @typedef {Object} model.OAuthConfigRequest.$Properties
         * @property {model.OAuthLoginChannel|null} [channel] OAuthConfigRequest channel
         * @property {model.LoginSource|null} [source] OAuthConfigRequest source
         * @property {string|null} [account] OAuthConfigRequest account
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a OAuthConfigRequest.
         * @memberof model
         * @interface IOAuthConfigRequest
         * @augments model.OAuthConfigRequest.$Properties
         * @deprecated Use model.OAuthConfigRequest.$Properties instead.
         */

        /**
         * Shape of a OAuthConfigRequest.
         * @typedef {model.OAuthConfigRequest.$Properties} model.OAuthConfigRequest.$Shape
         */

        /**
         * Constructs a new OAuthConfigRequest.
         * @memberof model
         * @classdesc Represents a OAuthConfigRequest.
         * @constructor
         * @param {model.OAuthConfigRequest.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const OAuthConfigRequest = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * OAuthConfigRequest channel.
         * @member {model.OAuthLoginChannel} channel
         * @memberof model.OAuthConfigRequest
         * @instance
         */
        OAuthConfigRequest.prototype.channel = 0;

        /**
         * OAuthConfigRequest source.
         * @member {model.LoginSource} source
         * @memberof model.OAuthConfigRequest
         * @instance
         */
        OAuthConfigRequest.prototype.source = 0;

        /**
         * OAuthConfigRequest account.
         * @member {string} account
         * @memberof model.OAuthConfigRequest
         * @instance
         */
        OAuthConfigRequest.prototype.account = "";

        /**
         * Creates a new OAuthConfigRequest instance using the specified properties.
         * @function create
         * @memberof model.OAuthConfigRequest
         * @static
         * @param {model.OAuthConfigRequest.$Properties=} [properties] Properties to set
         * @returns {model.OAuthConfigRequest} OAuthConfigRequest instance
         * @type {{
         *   (properties: model.OAuthConfigRequest.$Shape): model.OAuthConfigRequest & model.OAuthConfigRequest.$Shape;
         *   (properties?: model.OAuthConfigRequest.$Properties): model.OAuthConfigRequest;
         * }}
         */
        OAuthConfigRequest.create = function(properties) {
            return new OAuthConfigRequest(properties);
        };

        /**
         * Encodes the specified OAuthConfigRequest message. Does not implicitly {@link model.OAuthConfigRequest.verify|verify} messages.
         * @function encode
         * @memberof model.OAuthConfigRequest
         * @static
         * @param {model.OAuthConfigRequest.$Properties} message OAuthConfigRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OAuthConfigRequest.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.channel != null && $Object.hasOwnProperty.call(message, "channel") && message.channel !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.channel);
            if (message.source != null && $Object.hasOwnProperty.call(message, "source") && message.source !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.source);
            if (message.account != null && $Object.hasOwnProperty.call(message, "account") && message.account !== "")
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.account);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified OAuthConfigRequest message, length delimited. Does not implicitly {@link model.OAuthConfigRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.OAuthConfigRequest
         * @static
         * @param {model.OAuthConfigRequest.$Properties} message OAuthConfigRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OAuthConfigRequest.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a OAuthConfigRequest message from the specified reader or buffer.
         * @function decode
         * @memberof model.OAuthConfigRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.OAuthConfigRequest & model.OAuthConfigRequest.$Shape} OAuthConfigRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OAuthConfigRequest.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.model.OAuthConfigRequest();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.channel = value;
                        else
                            delete message.channel;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.source = value;
                        else
                            delete message.source;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.account = value;
                        else
                            delete message.account;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a OAuthConfigRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.OAuthConfigRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.OAuthConfigRequest & model.OAuthConfigRequest.$Shape} OAuthConfigRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OAuthConfigRequest.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a OAuthConfigRequest message.
         * @function verify
         * @memberof model.OAuthConfigRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        OAuthConfigRequest.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.channel != null && $Object.hasOwnProperty.call(message, "channel"))
                if (typeof message.channel !== "number" || (message.channel | 0) !== message.channel)
                    return "channel: enum value expected";
            if (message.source != null && $Object.hasOwnProperty.call(message, "source"))
                if (typeof message.source !== "number" || (message.source | 0) !== message.source)
                    return "source: enum value expected";
            if (message.account != null && $Object.hasOwnProperty.call(message, "account"))
                if (!$util.isString(message.account))
                    return "account: string expected";
            return null;
        };

        /**
         * Creates a OAuthConfigRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.OAuthConfigRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.OAuthConfigRequest} OAuthConfigRequest
         */
        OAuthConfigRequest.fromObject = function (object, _depth) {
            if (object instanceof $root.model.OAuthConfigRequest)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.OAuthConfigRequest: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.OAuthConfigRequest();
            if (object.channel !== 0 && (typeof object.channel !== "string" || $root.model.OAuthLoginChannel[object.channel] !== 0))
                switch (object.channel) {
                case "LOGINWITHJACCOUNT":
                case 0:
                    message.channel = 0;
                    break;
                case "LOGINWITHSJTUMAIL":
                case 1:
                    message.channel = 1;
                    break;
                default:
                    if (typeof object.channel === "number" && (object.channel | 0) === object.channel)
                        message.channel = object.channel;
                }
            if (object.source !== 0 && (typeof object.source !== "string" || $root.model.LoginSource[object.source] !== 0))
                switch (object.source) {
                case "LOGINSOURCEIOS":
                case 0:
                    message.source = 0;
                    break;
                case "LOGINSOURCEANDROID":
                case 1:
                    message.source = 1;
                    break;
                case "LOGINSOURCEWEB":
                case 2:
                    message.source = 2;
                    break;
                default:
                    if (typeof object.source === "number" && (object.source | 0) === object.source)
                        message.source = object.source;
                }
            if (object.account != null)
                if (typeof object.account !== "string" || object.account.length)
                    message.account = $String(object.account);
            return message;
        };

        /**
         * Creates a plain object from a OAuthConfigRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.OAuthConfigRequest
         * @static
         * @param {model.OAuthConfigRequest} message OAuthConfigRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        OAuthConfigRequest.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.channel = options.enums === $String ? "LOGINWITHJACCOUNT" : 0;
                object.source = options.enums === $String ? "LOGINSOURCEIOS" : 0;
                object.account = "";
            }
            if (message.channel != null && $Object.hasOwnProperty.call(message, "channel"))
                object.channel = options.enums === $String ? $root.model.OAuthLoginChannel[message.channel] === $undefined ? message.channel : $root.model.OAuthLoginChannel[message.channel] : message.channel;
            if (message.source != null && $Object.hasOwnProperty.call(message, "source"))
                object.source = options.enums === $String ? $root.model.LoginSource[message.source] === $undefined ? message.source : $root.model.LoginSource[message.source] : message.source;
            if (message.account != null && $Object.hasOwnProperty.call(message, "account"))
                object.account = message.account;
            return object;
        };

        /**
         * Converts this OAuthConfigRequest to JSON.
         * @function toJSON
         * @memberof model.OAuthConfigRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        OAuthConfigRequest.prototype.toJSON = function() {
            return OAuthConfigRequest.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for OAuthConfigRequest
         * @function getTypeUrl
         * @memberof model.OAuthConfigRequest
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        OAuthConfigRequest.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.OAuthConfigRequest";
        };

        return OAuthConfigRequest;
    })();

    model.OAuthConfigResponse = (function() {

        /**
         * Properties of a OAuthConfigResponse.
         * @typedef {Object} model.OAuthConfigResponse.$Properties
         * @property {string|null} [authorizeUrl] OAuthConfigResponse authorizeUrl
         * @property {string|null} [clientId] OAuthConfigResponse clientId
         * @property {Array.<string>|null} [scopes] OAuthConfigResponse scopes
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a OAuthConfigResponse.
         * @memberof model
         * @interface IOAuthConfigResponse
         * @augments model.OAuthConfigResponse.$Properties
         * @deprecated Use model.OAuthConfigResponse.$Properties instead.
         */

        /**
         * Shape of a OAuthConfigResponse.
         * @typedef {model.OAuthConfigResponse.$Properties} model.OAuthConfigResponse.$Shape
         */

        /**
         * Constructs a new OAuthConfigResponse.
         * @memberof model
         * @classdesc Represents a OAuthConfigResponse.
         * @constructor
         * @param {model.OAuthConfigResponse.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const OAuthConfigResponse = function (properties) {
            this.scopes = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * OAuthConfigResponse authorizeUrl.
         * @member {string} authorizeUrl
         * @memberof model.OAuthConfigResponse
         * @instance
         */
        OAuthConfigResponse.prototype.authorizeUrl = "";

        /**
         * OAuthConfigResponse clientId.
         * @member {string} clientId
         * @memberof model.OAuthConfigResponse
         * @instance
         */
        OAuthConfigResponse.prototype.clientId = "";

        /**
         * OAuthConfigResponse scopes.
         * @member {Array.<string>} scopes
         * @memberof model.OAuthConfigResponse
         * @instance
         */
        OAuthConfigResponse.prototype.scopes = $util.emptyArray;

        /**
         * Creates a new OAuthConfigResponse instance using the specified properties.
         * @function create
         * @memberof model.OAuthConfigResponse
         * @static
         * @param {model.OAuthConfigResponse.$Properties=} [properties] Properties to set
         * @returns {model.OAuthConfigResponse} OAuthConfigResponse instance
         * @type {{
         *   (properties: model.OAuthConfigResponse.$Shape): model.OAuthConfigResponse & model.OAuthConfigResponse.$Shape;
         *   (properties?: model.OAuthConfigResponse.$Properties): model.OAuthConfigResponse;
         * }}
         */
        OAuthConfigResponse.create = function(properties) {
            return new OAuthConfigResponse(properties);
        };

        /**
         * Encodes the specified OAuthConfigResponse message. Does not implicitly {@link model.OAuthConfigResponse.verify|verify} messages.
         * @function encode
         * @memberof model.OAuthConfigResponse
         * @static
         * @param {model.OAuthConfigResponse.$Properties} message OAuthConfigResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OAuthConfigResponse.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.authorizeUrl != null && $Object.hasOwnProperty.call(message, "authorizeUrl") && message.authorizeUrl !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.authorizeUrl);
            if (message.clientId != null && $Object.hasOwnProperty.call(message, "clientId") && message.clientId !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.clientId);
            if (message.scopes != null && message.scopes.length)
                for (let i = 0; i < message.scopes.length; ++i)
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.scopes[i]);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified OAuthConfigResponse message, length delimited. Does not implicitly {@link model.OAuthConfigResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.OAuthConfigResponse
         * @static
         * @param {model.OAuthConfigResponse.$Properties} message OAuthConfigResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OAuthConfigResponse.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a OAuthConfigResponse message from the specified reader or buffer.
         * @function decode
         * @memberof model.OAuthConfigResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.OAuthConfigResponse & model.OAuthConfigResponse.$Shape} OAuthConfigResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OAuthConfigResponse.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.model.OAuthConfigResponse();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.authorizeUrl = value;
                        else
                            delete message.authorizeUrl;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.clientId = value;
                        else
                            delete message.clientId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if (!(message.scopes && message.scopes.length))
                            message.scopes = [];
                        message.scopes.push(reader.stringVerify());
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a OAuthConfigResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.OAuthConfigResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.OAuthConfigResponse & model.OAuthConfigResponse.$Shape} OAuthConfigResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OAuthConfigResponse.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a OAuthConfigResponse message.
         * @function verify
         * @memberof model.OAuthConfigResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        OAuthConfigResponse.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.authorizeUrl != null && $Object.hasOwnProperty.call(message, "authorizeUrl"))
                if (!$util.isString(message.authorizeUrl))
                    return "authorizeUrl: string expected";
            if (message.clientId != null && $Object.hasOwnProperty.call(message, "clientId"))
                if (!$util.isString(message.clientId))
                    return "clientId: string expected";
            if (message.scopes != null && $Object.hasOwnProperty.call(message, "scopes")) {
                if (!$Array.isArray(message.scopes))
                    return "scopes: array expected";
                for (let i = 0; i < message.scopes.length; ++i)
                    if (!$util.isString(message.scopes[i]))
                        return "scopes: string[] expected";
            }
            return null;
        };

        /**
         * Creates a OAuthConfigResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.OAuthConfigResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.OAuthConfigResponse} OAuthConfigResponse
         */
        OAuthConfigResponse.fromObject = function (object, _depth) {
            if (object instanceof $root.model.OAuthConfigResponse)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.OAuthConfigResponse: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.OAuthConfigResponse();
            if (object.authorizeUrl != null)
                if (typeof object.authorizeUrl !== "string" || object.authorizeUrl.length)
                    message.authorizeUrl = $String(object.authorizeUrl);
            if (object.clientId != null)
                if (typeof object.clientId !== "string" || object.clientId.length)
                    message.clientId = $String(object.clientId);
            if (object.scopes) {
                if (!$Array.isArray(object.scopes))
                    throw $TypeError(".model.OAuthConfigResponse.scopes: array expected");
                message.scopes = $Array(object.scopes.length);
                for (let i = 0; i < object.scopes.length; ++i)
                    message.scopes[i] = $String(object.scopes[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a OAuthConfigResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.OAuthConfigResponse
         * @static
         * @param {model.OAuthConfigResponse} message OAuthConfigResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        OAuthConfigResponse.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.scopes = [];
            if (options.defaults) {
                object.authorizeUrl = "";
                object.clientId = "";
            }
            if (message.authorizeUrl != null && $Object.hasOwnProperty.call(message, "authorizeUrl"))
                object.authorizeUrl = message.authorizeUrl;
            if (message.clientId != null && $Object.hasOwnProperty.call(message, "clientId"))
                object.clientId = message.clientId;
            if (message.scopes && message.scopes.length) {
                object.scopes = $Array(message.scopes.length);
                for (let j = 0; j < message.scopes.length; ++j)
                    object.scopes[j] = message.scopes[j];
            }
            return object;
        };

        /**
         * Converts this OAuthConfigResponse to JSON.
         * @function toJSON
         * @memberof model.OAuthConfigResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        OAuthConfigResponse.prototype.toJSON = function() {
            return OAuthConfigResponse.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for OAuthConfigResponse
         * @function getTypeUrl
         * @memberof model.OAuthConfigResponse
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        OAuthConfigResponse.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.OAuthConfigResponse";
        };

        return OAuthConfigResponse;
    })();

    model.OAuthLoginRequest = (function() {

        /**
         * Properties of a OAuthLoginRequest.
         * @typedef {Object} model.OAuthLoginRequest.$Properties
         * @property {string|null} [code] OAuthLoginRequest code
         * @property {model.OAuthLoginChannel|null} [channel] OAuthLoginRequest channel
         * @property {model.LoginSource|null} [source] OAuthLoginRequest source
         * @property {model.WebSource|null} [webSource] OAuthLoginRequest webSource
         * @property {string|null} [account] OAuthLoginRequest account
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a OAuthLoginRequest.
         * @memberof model
         * @interface IOAuthLoginRequest
         * @augments model.OAuthLoginRequest.$Properties
         * @deprecated Use model.OAuthLoginRequest.$Properties instead.
         */

        /**
         * Shape of a OAuthLoginRequest.
         * @typedef {model.OAuthLoginRequest.$Properties} model.OAuthLoginRequest.$Shape
         */

        /**
         * Constructs a new OAuthLoginRequest.
         * @memberof model
         * @classdesc Represents a OAuthLoginRequest.
         * @constructor
         * @param {model.OAuthLoginRequest.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const OAuthLoginRequest = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * OAuthLoginRequest code.
         * @member {string} code
         * @memberof model.OAuthLoginRequest
         * @instance
         */
        OAuthLoginRequest.prototype.code = "";

        /**
         * OAuthLoginRequest channel.
         * @member {model.OAuthLoginChannel} channel
         * @memberof model.OAuthLoginRequest
         * @instance
         */
        OAuthLoginRequest.prototype.channel = 0;

        /**
         * OAuthLoginRequest source.
         * @member {model.LoginSource} source
         * @memberof model.OAuthLoginRequest
         * @instance
         */
        OAuthLoginRequest.prototype.source = 0;

        /**
         * OAuthLoginRequest webSource.
         * @member {model.WebSource} webSource
         * @memberof model.OAuthLoginRequest
         * @instance
         */
        OAuthLoginRequest.prototype.webSource = 0;

        /**
         * OAuthLoginRequest account.
         * @member {string} account
         * @memberof model.OAuthLoginRequest
         * @instance
         */
        OAuthLoginRequest.prototype.account = "";

        /**
         * Creates a new OAuthLoginRequest instance using the specified properties.
         * @function create
         * @memberof model.OAuthLoginRequest
         * @static
         * @param {model.OAuthLoginRequest.$Properties=} [properties] Properties to set
         * @returns {model.OAuthLoginRequest} OAuthLoginRequest instance
         * @type {{
         *   (properties: model.OAuthLoginRequest.$Shape): model.OAuthLoginRequest & model.OAuthLoginRequest.$Shape;
         *   (properties?: model.OAuthLoginRequest.$Properties): model.OAuthLoginRequest;
         * }}
         */
        OAuthLoginRequest.create = function(properties) {
            return new OAuthLoginRequest(properties);
        };

        /**
         * Encodes the specified OAuthLoginRequest message. Does not implicitly {@link model.OAuthLoginRequest.verify|verify} messages.
         * @function encode
         * @memberof model.OAuthLoginRequest
         * @static
         * @param {model.OAuthLoginRequest.$Properties} message OAuthLoginRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OAuthLoginRequest.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.code != null && $Object.hasOwnProperty.call(message, "code") && message.code !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.code);
            if (message.channel != null && $Object.hasOwnProperty.call(message, "channel") && message.channel !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.channel);
            if (message.source != null && $Object.hasOwnProperty.call(message, "source") && message.source !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.source);
            if (message.webSource != null && $Object.hasOwnProperty.call(message, "webSource") && message.webSource !== 0)
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.webSource);
            if (message.account != null && $Object.hasOwnProperty.call(message, "account") && message.account !== "")
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.account);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified OAuthLoginRequest message, length delimited. Does not implicitly {@link model.OAuthLoginRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.OAuthLoginRequest
         * @static
         * @param {model.OAuthLoginRequest.$Properties} message OAuthLoginRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OAuthLoginRequest.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a OAuthLoginRequest message from the specified reader or buffer.
         * @function decode
         * @memberof model.OAuthLoginRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.OAuthLoginRequest & model.OAuthLoginRequest.$Shape} OAuthLoginRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OAuthLoginRequest.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.model.OAuthLoginRequest();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.code = value;
                        else
                            delete message.code;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.channel = value;
                        else
                            delete message.channel;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.source = value;
                        else
                            delete message.source;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.webSource = value;
                        else
                            delete message.webSource;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.account = value;
                        else
                            delete message.account;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a OAuthLoginRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.OAuthLoginRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.OAuthLoginRequest & model.OAuthLoginRequest.$Shape} OAuthLoginRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OAuthLoginRequest.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a OAuthLoginRequest message.
         * @function verify
         * @memberof model.OAuthLoginRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        OAuthLoginRequest.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.code != null && $Object.hasOwnProperty.call(message, "code"))
                if (!$util.isString(message.code))
                    return "code: string expected";
            if (message.channel != null && $Object.hasOwnProperty.call(message, "channel"))
                if (typeof message.channel !== "number" || (message.channel | 0) !== message.channel)
                    return "channel: enum value expected";
            if (message.source != null && $Object.hasOwnProperty.call(message, "source"))
                if (typeof message.source !== "number" || (message.source | 0) !== message.source)
                    return "source: enum value expected";
            if (message.webSource != null && $Object.hasOwnProperty.call(message, "webSource"))
                if (typeof message.webSource !== "number" || (message.webSource | 0) !== message.webSource)
                    return "webSource: enum value expected";
            if (message.account != null && $Object.hasOwnProperty.call(message, "account"))
                if (!$util.isString(message.account))
                    return "account: string expected";
            return null;
        };

        /**
         * Creates a OAuthLoginRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.OAuthLoginRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.OAuthLoginRequest} OAuthLoginRequest
         */
        OAuthLoginRequest.fromObject = function (object, _depth) {
            if (object instanceof $root.model.OAuthLoginRequest)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.OAuthLoginRequest: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.OAuthLoginRequest();
            if (object.code != null)
                if (typeof object.code !== "string" || object.code.length)
                    message.code = $String(object.code);
            if (object.channel !== 0 && (typeof object.channel !== "string" || $root.model.OAuthLoginChannel[object.channel] !== 0))
                switch (object.channel) {
                case "LOGINWITHJACCOUNT":
                case 0:
                    message.channel = 0;
                    break;
                case "LOGINWITHSJTUMAIL":
                case 1:
                    message.channel = 1;
                    break;
                default:
                    if (typeof object.channel === "number" && (object.channel | 0) === object.channel)
                        message.channel = object.channel;
                }
            if (object.source !== 0 && (typeof object.source !== "string" || $root.model.LoginSource[object.source] !== 0))
                switch (object.source) {
                case "LOGINSOURCEIOS":
                case 0:
                    message.source = 0;
                    break;
                case "LOGINSOURCEANDROID":
                case 1:
                    message.source = 1;
                    break;
                case "LOGINSOURCEWEB":
                case 2:
                    message.source = 2;
                    break;
                default:
                    if (typeof object.source === "number" && (object.source | 0) === object.source)
                        message.source = object.source;
                }
            if (object.webSource !== 0 && (typeof object.webSource !== "string" || $root.model.WebSource[object.webSource] !== 0))
                switch (object.webSource) {
                case "WEBSOURCELOCALHOST":
                case 0:
                    message.webSource = 0;
                    break;
                case "WEBSOURCEDEVSERVER":
                case 1:
                    message.webSource = 1;
                    break;
                case "WEBSOURCEPRODSERVER":
                case 2:
                    message.webSource = 2;
                    break;
                default:
                    if (typeof object.webSource === "number" && (object.webSource | 0) === object.webSource)
                        message.webSource = object.webSource;
                }
            if (object.account != null)
                if (typeof object.account !== "string" || object.account.length)
                    message.account = $String(object.account);
            return message;
        };

        /**
         * Creates a plain object from a OAuthLoginRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.OAuthLoginRequest
         * @static
         * @param {model.OAuthLoginRequest} message OAuthLoginRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        OAuthLoginRequest.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.code = "";
                object.channel = options.enums === $String ? "LOGINWITHJACCOUNT" : 0;
                object.source = options.enums === $String ? "LOGINSOURCEIOS" : 0;
                object.webSource = options.enums === $String ? "WEBSOURCELOCALHOST" : 0;
                object.account = "";
            }
            if (message.code != null && $Object.hasOwnProperty.call(message, "code"))
                object.code = message.code;
            if (message.channel != null && $Object.hasOwnProperty.call(message, "channel"))
                object.channel = options.enums === $String ? $root.model.OAuthLoginChannel[message.channel] === $undefined ? message.channel : $root.model.OAuthLoginChannel[message.channel] : message.channel;
            if (message.source != null && $Object.hasOwnProperty.call(message, "source"))
                object.source = options.enums === $String ? $root.model.LoginSource[message.source] === $undefined ? message.source : $root.model.LoginSource[message.source] : message.source;
            if (message.webSource != null && $Object.hasOwnProperty.call(message, "webSource"))
                object.webSource = options.enums === $String ? $root.model.WebSource[message.webSource] === $undefined ? message.webSource : $root.model.WebSource[message.webSource] : message.webSource;
            if (message.account != null && $Object.hasOwnProperty.call(message, "account"))
                object.account = message.account;
            return object;
        };

        /**
         * Converts this OAuthLoginRequest to JSON.
         * @function toJSON
         * @memberof model.OAuthLoginRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        OAuthLoginRequest.prototype.toJSON = function() {
            return OAuthLoginRequest.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for OAuthLoginRequest
         * @function getTypeUrl
         * @memberof model.OAuthLoginRequest
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        OAuthLoginRequest.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.OAuthLoginRequest";
        };

        return OAuthLoginRequest;
    })();

    model.OAuthLoginResponse = (function() {

        /**
         * Properties of a OAuthLoginResponse.
         * @typedef {Object} model.OAuthLoginResponse.$Properties
         * @property {string|null} [token] OAuthLoginResponse token
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a OAuthLoginResponse.
         * @memberof model
         * @interface IOAuthLoginResponse
         * @augments model.OAuthLoginResponse.$Properties
         * @deprecated Use model.OAuthLoginResponse.$Properties instead.
         */

        /**
         * Shape of a OAuthLoginResponse.
         * @typedef {model.OAuthLoginResponse.$Properties} model.OAuthLoginResponse.$Shape
         */

        /**
         * Constructs a new OAuthLoginResponse.
         * @memberof model
         * @classdesc Represents a OAuthLoginResponse.
         * @constructor
         * @param {model.OAuthLoginResponse.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const OAuthLoginResponse = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * OAuthLoginResponse token.
         * @member {string} token
         * @memberof model.OAuthLoginResponse
         * @instance
         */
        OAuthLoginResponse.prototype.token = "";

        /**
         * Creates a new OAuthLoginResponse instance using the specified properties.
         * @function create
         * @memberof model.OAuthLoginResponse
         * @static
         * @param {model.OAuthLoginResponse.$Properties=} [properties] Properties to set
         * @returns {model.OAuthLoginResponse} OAuthLoginResponse instance
         * @type {{
         *   (properties: model.OAuthLoginResponse.$Shape): model.OAuthLoginResponse & model.OAuthLoginResponse.$Shape;
         *   (properties?: model.OAuthLoginResponse.$Properties): model.OAuthLoginResponse;
         * }}
         */
        OAuthLoginResponse.create = function(properties) {
            return new OAuthLoginResponse(properties);
        };

        /**
         * Encodes the specified OAuthLoginResponse message. Does not implicitly {@link model.OAuthLoginResponse.verify|verify} messages.
         * @function encode
         * @memberof model.OAuthLoginResponse
         * @static
         * @param {model.OAuthLoginResponse.$Properties} message OAuthLoginResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OAuthLoginResponse.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.token != null && $Object.hasOwnProperty.call(message, "token") && message.token !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.token);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified OAuthLoginResponse message, length delimited. Does not implicitly {@link model.OAuthLoginResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.OAuthLoginResponse
         * @static
         * @param {model.OAuthLoginResponse.$Properties} message OAuthLoginResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OAuthLoginResponse.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a OAuthLoginResponse message from the specified reader or buffer.
         * @function decode
         * @memberof model.OAuthLoginResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.OAuthLoginResponse & model.OAuthLoginResponse.$Shape} OAuthLoginResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OAuthLoginResponse.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.model.OAuthLoginResponse();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.token = value;
                        else
                            delete message.token;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a OAuthLoginResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.OAuthLoginResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.OAuthLoginResponse & model.OAuthLoginResponse.$Shape} OAuthLoginResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OAuthLoginResponse.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a OAuthLoginResponse message.
         * @function verify
         * @memberof model.OAuthLoginResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        OAuthLoginResponse.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.token != null && $Object.hasOwnProperty.call(message, "token"))
                if (!$util.isString(message.token))
                    return "token: string expected";
            return null;
        };

        /**
         * Creates a OAuthLoginResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.OAuthLoginResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.OAuthLoginResponse} OAuthLoginResponse
         */
        OAuthLoginResponse.fromObject = function (object, _depth) {
            if (object instanceof $root.model.OAuthLoginResponse)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.OAuthLoginResponse: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.OAuthLoginResponse();
            if (object.token != null)
                if (typeof object.token !== "string" || object.token.length)
                    message.token = $String(object.token);
            return message;
        };

        /**
         * Creates a plain object from a OAuthLoginResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.OAuthLoginResponse
         * @static
         * @param {model.OAuthLoginResponse} message OAuthLoginResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        OAuthLoginResponse.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.token = "";
            if (message.token != null && $Object.hasOwnProperty.call(message, "token"))
                object.token = message.token;
            return object;
        };

        /**
         * Converts this OAuthLoginResponse to JSON.
         * @function toJSON
         * @memberof model.OAuthLoginResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        OAuthLoginResponse.prototype.toJSON = function() {
            return OAuthLoginResponse.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for OAuthLoginResponse
         * @function getTypeUrl
         * @memberof model.OAuthLoginResponse
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        OAuthLoginResponse.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.OAuthLoginResponse";
        };

        return OAuthLoginResponse;
    })();

    model.TreeHole = (function() {

        /**
         * Constructs a new TreeHole service.
         * @memberof model
         * @classdesc Represents a TreeHole
         * @extends $protobuf.rpc.Service
         * @constructor
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         */
        const TreeHole = function(rpcImpl, requestDelimited, responseDelimited) {
            $protobuf.rpc.Service.call(this, rpcImpl, requestDelimited, responseDelimited);
        };

        $Object.defineProperty(TreeHole.prototype = $Object.create($protobuf.rpc.Service.prototype), "constructor", { value: TreeHole, writable: true, enumerable: false, configurable: true });

        /**
         * Creates new TreeHole service using the specified rpc implementation.
         * @function create
         * @memberof model.TreeHole
         * @static
         * @param {$protobuf.RPCImpl} rpcImpl RPC implementation
         * @param {boolean} [requestDelimited=false] Whether requests are length-delimited
         * @param {boolean} [responseDelimited=false] Whether responses are length-delimited
         * @returns {TreeHole} RPC service. Useful where requests and/or responses are streamed.
         */
        TreeHole.create = function(rpcImpl, requestDelimited, responseDelimited) {
            return new this(rpcImpl, requestDelimited, responseDelimited);
        };

        /**
         * Callback as used by {@link model.TreeHole#ping}.
         * @memberof model.TreeHole
         * @typedef PingCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.EmptyRequest} [response] EmptyRequest
         */

        /**
         * Calls Ping.
         * @memberof model.TreeHole
         * @typedef Ping
         * @type {{
         *   (request: model.IEmptyRequest, callback: model.TreeHole.PingCallback): void;
         *   (request: model.IEmptyRequest): Promise<model.EmptyRequest>;
         *   readonly name: "Ping";
         *   readonly path: "/model.TreeHole/Ping";
         *   readonly requestType: "EmptyRequest";
         *   readonly responseType: "EmptyRequest";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls Ping.
         * @name model.TreeHole#ping
         * @type {model.TreeHole.Ping}
         */
        $Object.defineProperties(TreeHole.prototype.ping = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.ping, $root.model.EmptyRequest, $root.model.EmptyRequest, request, callback);
        }, {
            name: { value: "Ping" },
            path: { value: "/model.TreeHole/Ping" },
            requestType: { value: "EmptyRequest" },
            responseType: { value: "EmptyRequest" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getOAuthConfig}.
         * @memberof model.TreeHole
         * @typedef GetOAuthConfigCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.OAuthConfigResponse} [response] OAuthConfigResponse
         */

        /**
         * Calls GetOAuthConfig.
         * @memberof model.TreeHole
         * @typedef GetOAuthConfig
         * @type {{
         *   (request: model.IOAuthConfigRequest, callback: model.TreeHole.GetOAuthConfigCallback): void;
         *   (request: model.IOAuthConfigRequest): Promise<model.OAuthConfigResponse>;
         *   readonly name: "GetOAuthConfig";
         *   readonly path: "/model.TreeHole/GetOAuthConfig";
         *   readonly requestType: "OAuthConfigRequest";
         *   readonly responseType: "OAuthConfigResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetOAuthConfig.
         * @name model.TreeHole#getOAuthConfig
         * @type {model.TreeHole.GetOAuthConfig}
         */
        $Object.defineProperties(TreeHole.prototype.getOAuthConfig = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getOAuthConfig, $root.model.OAuthConfigRequest, $root.model.OAuthConfigResponse, request, callback);
        }, {
            name: { value: "GetOAuthConfig" },
            path: { value: "/model.TreeHole/GetOAuthConfig" },
            requestType: { value: "OAuthConfigRequest" },
            responseType: { value: "OAuthConfigResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#oAuthLogin}.
         * @memberof model.TreeHole
         * @typedef OAuthLoginCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.OAuthLoginResponse} [response] OAuthLoginResponse
         */

        /**
         * Calls OAuthLogin.
         * @memberof model.TreeHole
         * @typedef OAuthLogin
         * @type {{
         *   (request: model.IOAuthLoginRequest, callback: model.TreeHole.OAuthLoginCallback): void;
         *   (request: model.IOAuthLoginRequest): Promise<model.OAuthLoginResponse>;
         *   readonly name: "OAuthLogin";
         *   readonly path: "/model.TreeHole/OAuthLogin";
         *   readonly requestType: "OAuthLoginRequest";
         *   readonly responseType: "OAuthLoginResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls OAuthLogin.
         * @name model.TreeHole#oAuthLogin
         * @type {model.TreeHole.OAuthLogin}
         */
        $Object.defineProperties(TreeHole.prototype.oAuthLogin = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.oAuthLogin, $root.model.OAuthLoginRequest, $root.model.OAuthLoginResponse, request, callback);
        }, {
            name: { value: "OAuthLogin" },
            path: { value: "/model.TreeHole/OAuthLogin" },
            requestType: { value: "OAuthLoginRequest" },
            responseType: { value: "OAuthLoginResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        return TreeHole;
    })();

    return model;
})();

export {
  $root as default
};
