/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-mixed-operators, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
import $protobuf from "protobufjs/minimal.js";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;
const $Object = $util.global.Object, $undefined = $util.global.undefined, $Error = $util.global.Error, $RangeError = $util.global.RangeError, $TypeError = $util.global.TypeError, $Boolean = $util.global.Boolean, $Number = $util.global.Number, $parseInt = $util.global.parseInt, $String = $util.global.String, $BigInt = $util.global.BigInt, $Array = $util.global.Array, $isFinite = $util.global.isFinite;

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

    model.BoolValue = (function() {

        /**
         * Properties of a BoolValue.
         * @typedef {Object} model.BoolValue.$Properties
         * @property {boolean|null} [value] BoolValue value
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a BoolValue.
         * @memberof model
         * @interface IBoolValue
         * @augments model.BoolValue.$Properties
         * @deprecated Use model.BoolValue.$Properties instead.
         */

        /**
         * Shape of a BoolValue.
         * @typedef {model.BoolValue.$Properties} model.BoolValue.$Shape
         */

        /**
         * Constructs a new BoolValue.
         * @memberof model
         * @classdesc Represents a BoolValue.
         * @constructor
         * @param {model.BoolValue.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const BoolValue = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * BoolValue value.
         * @member {boolean} value
         * @memberof model.BoolValue
         * @instance
         */
        BoolValue.prototype.value = false;

        /**
         * Creates a new BoolValue instance using the specified properties.
         * @function create
         * @memberof model.BoolValue
         * @static
         * @param {model.BoolValue.$Properties=} [properties] Properties to set
         * @returns {model.BoolValue} BoolValue instance
         * @type {{
         *   (properties: model.BoolValue.$Shape): model.BoolValue & model.BoolValue.$Shape;
         *   (properties?: model.BoolValue.$Properties): model.BoolValue;
         * }}
         */
        BoolValue.create = function(properties) {
            return new BoolValue(properties);
        };

        /**
         * Encodes the specified BoolValue message. Does not implicitly {@link model.BoolValue.verify|verify} messages.
         * @function encode
         * @memberof model.BoolValue
         * @static
         * @param {model.BoolValue.$Properties} message BoolValue message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BoolValue.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.value != null && $Object.hasOwnProperty.call(message, "value") && message.value !== false)
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.value);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified BoolValue message, length delimited. Does not implicitly {@link model.BoolValue.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.BoolValue
         * @static
         * @param {model.BoolValue.$Properties} message BoolValue message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BoolValue.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a BoolValue message from the specified reader or buffer.
         * @function decode
         * @memberof model.BoolValue
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.BoolValue & model.BoolValue.$Shape} BoolValue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BoolValue.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.BoolValue();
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
                        if (value = reader.bool())
                            message.value = value;
                        else
                            delete message.value;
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
         * Decodes a BoolValue message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.BoolValue
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.BoolValue & model.BoolValue.$Shape} BoolValue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BoolValue.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BoolValue message.
         * @function verify
         * @memberof model.BoolValue
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BoolValue.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
                if (typeof message.value !== "boolean")
                    return "value: boolean expected";
            return null;
        };

        /**
         * Creates a BoolValue message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.BoolValue
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.BoolValue} BoolValue
         */
        BoolValue.fromObject = function (object, _depth) {
            if (object instanceof $root.model.BoolValue)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.BoolValue: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.BoolValue();
            if (object.value != null)
                if (object.value)
                    message.value = $Boolean(object.value);
            return message;
        };

        /**
         * Creates a plain object from a BoolValue message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.BoolValue
         * @static
         * @param {model.BoolValue} message BoolValue
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        BoolValue.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.value = false;
            if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
                object.value = message.value;
            return object;
        };

        /**
         * Converts this BoolValue to JSON.
         * @function toJSON
         * @memberof model.BoolValue
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        BoolValue.prototype.toJSON = function() {
            return BoolValue.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for BoolValue
         * @function getTypeUrl
         * @memberof model.BoolValue
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        BoolValue.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.BoolValue";
        };

        return BoolValue;
    })();

    model.UInt64Value = (function() {

        /**
         * Properties of a UInt64Value.
         * @typedef {Object} model.UInt64Value.$Properties
         * @property {number|Long|null} [value] UInt64Value value
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a UInt64Value.
         * @memberof model
         * @interface IUInt64Value
         * @augments model.UInt64Value.$Properties
         * @deprecated Use model.UInt64Value.$Properties instead.
         */

        /**
         * Shape of a UInt64Value.
         * @typedef {model.UInt64Value.$Properties} model.UInt64Value.$Shape
         */

        /**
         * Constructs a new UInt64Value.
         * @memberof model
         * @classdesc Represents a UInt64Value.
         * @constructor
         * @param {model.UInt64Value.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const UInt64Value = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * UInt64Value value.
         * @member {number|Long} value
         * @memberof model.UInt64Value
         * @instance
         */
        UInt64Value.prototype.value = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Creates a new UInt64Value instance using the specified properties.
         * @function create
         * @memberof model.UInt64Value
         * @static
         * @param {model.UInt64Value.$Properties=} [properties] Properties to set
         * @returns {model.UInt64Value} UInt64Value instance
         * @type {{
         *   (properties: model.UInt64Value.$Shape): model.UInt64Value & model.UInt64Value.$Shape;
         *   (properties?: model.UInt64Value.$Properties): model.UInt64Value;
         * }}
         */
        UInt64Value.create = function(properties) {
            return new UInt64Value(properties);
        };

        /**
         * Encodes the specified UInt64Value message. Does not implicitly {@link model.UInt64Value.verify|verify} messages.
         * @function encode
         * @memberof model.UInt64Value
         * @static
         * @param {model.UInt64Value.$Properties} message UInt64Value message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UInt64Value.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.value != null && $Object.hasOwnProperty.call(message, "value") && (typeof message.value === "object" ? message.value.low || message.value.high : message.value !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.value);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified UInt64Value message, length delimited. Does not implicitly {@link model.UInt64Value.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.UInt64Value
         * @static
         * @param {model.UInt64Value.$Properties} message UInt64Value message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UInt64Value.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a UInt64Value message from the specified reader or buffer.
         * @function decode
         * @memberof model.UInt64Value
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.UInt64Value & model.UInt64Value.$Shape} UInt64Value
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UInt64Value.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.UInt64Value();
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
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.value = value;
                        else
                            delete message.value;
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
         * Decodes a UInt64Value message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.UInt64Value
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.UInt64Value & model.UInt64Value.$Shape} UInt64Value
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UInt64Value.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UInt64Value message.
         * @function verify
         * @memberof model.UInt64Value
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UInt64Value.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
                if (!$util.isInteger(message.value) && !(message.value && $util.isInteger(message.value.low) && $util.isInteger(message.value.high)))
                    return "value: integer|Long expected";
            return null;
        };

        /**
         * Creates a UInt64Value message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.UInt64Value
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.UInt64Value} UInt64Value
         */
        UInt64Value.fromObject = function (object, _depth) {
            if (object instanceof $root.model.UInt64Value)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.UInt64Value: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.UInt64Value();
            if (object.value != null)
                if (typeof object.value === "object" ? object.value.low || object.value.high : $Number(object.value) !== 0)
                    if ($util.Long)
                        message.value = $util.Long.fromValue(object.value, true);
                    else if (typeof object.value === "string")
                        message.value = $parseInt(object.value, 10);
                    else if (typeof object.value === "number")
                        message.value = object.value;
                    else if (typeof object.value === "object")
                        message.value = new $util.LongBits(object.value.low >>> 0, object.value.high >>> 0).toNumber(true);
            return message;
        };

        /**
         * Creates a plain object from a UInt64Value message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.UInt64Value
         * @static
         * @param {model.UInt64Value} message UInt64Value
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UInt64Value.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.value = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.value = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.value = typeof message.value === "number" ? $BigInt(message.value) : $util.Long.fromBits(message.value.low >>> 0, message.value.high >>> 0, true).toBigInt();
                else if (typeof message.value === "number")
                    object.value = options.longs === $String ? $String(message.value) : message.value;
                else
                    object.value = options.longs === $String ? $util.Long.prototype.toString.call(message.value) : options.longs === $Number ? new $util.LongBits(message.value.low >>> 0, message.value.high >>> 0).toNumber(true) : message.value;
            return object;
        };

        /**
         * Converts this UInt64Value to JSON.
         * @function toJSON
         * @memberof model.UInt64Value
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UInt64Value.prototype.toJSON = function() {
            return UInt64Value.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for UInt64Value
         * @function getTypeUrl
         * @memberof model.UInt64Value
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        UInt64Value.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.UInt64Value";
        };

        return UInt64Value;
    })();

    model.StringValue = (function() {

        /**
         * Properties of a StringValue.
         * @typedef {Object} model.StringValue.$Properties
         * @property {string|null} [value] StringValue value
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a StringValue.
         * @memberof model
         * @interface IStringValue
         * @augments model.StringValue.$Properties
         * @deprecated Use model.StringValue.$Properties instead.
         */

        /**
         * Shape of a StringValue.
         * @typedef {model.StringValue.$Properties} model.StringValue.$Shape
         */

        /**
         * Constructs a new StringValue.
         * @memberof model
         * @classdesc Represents a StringValue.
         * @constructor
         * @param {model.StringValue.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const StringValue = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * StringValue value.
         * @member {string} value
         * @memberof model.StringValue
         * @instance
         */
        StringValue.prototype.value = "";

        /**
         * Creates a new StringValue instance using the specified properties.
         * @function create
         * @memberof model.StringValue
         * @static
         * @param {model.StringValue.$Properties=} [properties] Properties to set
         * @returns {model.StringValue} StringValue instance
         * @type {{
         *   (properties: model.StringValue.$Shape): model.StringValue & model.StringValue.$Shape;
         *   (properties?: model.StringValue.$Properties): model.StringValue;
         * }}
         */
        StringValue.create = function(properties) {
            return new StringValue(properties);
        };

        /**
         * Encodes the specified StringValue message. Does not implicitly {@link model.StringValue.verify|verify} messages.
         * @function encode
         * @memberof model.StringValue
         * @static
         * @param {model.StringValue.$Properties} message StringValue message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        StringValue.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.value != null && $Object.hasOwnProperty.call(message, "value") && message.value !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.value);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified StringValue message, length delimited. Does not implicitly {@link model.StringValue.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.StringValue
         * @static
         * @param {model.StringValue.$Properties} message StringValue message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        StringValue.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a StringValue message from the specified reader or buffer.
         * @function decode
         * @memberof model.StringValue
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.StringValue & model.StringValue.$Shape} StringValue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        StringValue.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.StringValue();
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
                            message.value = value;
                        else
                            delete message.value;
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
         * Decodes a StringValue message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.StringValue
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.StringValue & model.StringValue.$Shape} StringValue
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        StringValue.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a StringValue message.
         * @function verify
         * @memberof model.StringValue
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        StringValue.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
                if (!$util.isString(message.value))
                    return "value: string expected";
            return null;
        };

        /**
         * Creates a StringValue message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.StringValue
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.StringValue} StringValue
         */
        StringValue.fromObject = function (object, _depth) {
            if (object instanceof $root.model.StringValue)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.StringValue: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.StringValue();
            if (object.value != null)
                if (typeof object.value !== "string" || object.value.length)
                    message.value = $String(object.value);
            return message;
        };

        /**
         * Creates a plain object from a StringValue message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.StringValue
         * @static
         * @param {model.StringValue} message StringValue
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        StringValue.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.value = "";
            if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
                object.value = message.value;
            return object;
        };

        /**
         * Converts this StringValue to JSON.
         * @function toJSON
         * @memberof model.StringValue
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        StringValue.prototype.toJSON = function() {
            return StringValue.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for StringValue
         * @function getTypeUrl
         * @memberof model.StringValue
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        StringValue.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.StringValue";
        };

        return StringValue;
    })();

    model.Int32Value = (function() {

        /**
         * Properties of an Int32Value.
         * @typedef {Object} model.Int32Value.$Properties
         * @property {number|null} [value] Int32Value value
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an Int32Value.
         * @memberof model
         * @interface IInt32Value
         * @augments model.Int32Value.$Properties
         * @deprecated Use model.Int32Value.$Properties instead.
         */

        /**
         * Shape of an Int32Value.
         * @typedef {model.Int32Value.$Properties} model.Int32Value.$Shape
         */

        /**
         * Constructs a new Int32Value.
         * @memberof model
         * @classdesc Represents an Int32Value.
         * @constructor
         * @param {model.Int32Value.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Int32Value = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Int32Value value.
         * @member {number} value
         * @memberof model.Int32Value
         * @instance
         */
        Int32Value.prototype.value = 0;

        /**
         * Creates a new Int32Value instance using the specified properties.
         * @function create
         * @memberof model.Int32Value
         * @static
         * @param {model.Int32Value.$Properties=} [properties] Properties to set
         * @returns {model.Int32Value} Int32Value instance
         * @type {{
         *   (properties: model.Int32Value.$Shape): model.Int32Value & model.Int32Value.$Shape;
         *   (properties?: model.Int32Value.$Properties): model.Int32Value;
         * }}
         */
        Int32Value.create = function(properties) {
            return new Int32Value(properties);
        };

        /**
         * Encodes the specified Int32Value message. Does not implicitly {@link model.Int32Value.verify|verify} messages.
         * @function encode
         * @memberof model.Int32Value
         * @static
         * @param {model.Int32Value.$Properties} message Int32Value message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Int32Value.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.value != null && $Object.hasOwnProperty.call(message, "value") && message.value !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.value);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Int32Value message, length delimited. Does not implicitly {@link model.Int32Value.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.Int32Value
         * @static
         * @param {model.Int32Value.$Properties} message Int32Value message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Int32Value.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an Int32Value message from the specified reader or buffer.
         * @function decode
         * @memberof model.Int32Value
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.Int32Value & model.Int32Value.$Shape} Int32Value
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Int32Value.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.Int32Value();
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
                            message.value = value;
                        else
                            delete message.value;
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
         * Decodes an Int32Value message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.Int32Value
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.Int32Value & model.Int32Value.$Shape} Int32Value
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Int32Value.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an Int32Value message.
         * @function verify
         * @memberof model.Int32Value
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Int32Value.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
                if (!$util.isInteger(message.value))
                    return "value: integer expected";
            return null;
        };

        /**
         * Creates an Int32Value message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.Int32Value
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.Int32Value} Int32Value
         */
        Int32Value.fromObject = function (object, _depth) {
            if (object instanceof $root.model.Int32Value)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.Int32Value: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.Int32Value();
            if (object.value != null)
                if ($Number(object.value) !== 0)
                    message.value = object.value | 0;
            return message;
        };

        /**
         * Creates a plain object from an Int32Value message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.Int32Value
         * @static
         * @param {model.Int32Value} message Int32Value
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Int32Value.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.value = 0;
            if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
                object.value = message.value;
            return object;
        };

        /**
         * Converts this Int32Value to JSON.
         * @function toJSON
         * @memberof model.Int32Value
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Int32Value.prototype.toJSON = function() {
            return Int32Value.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Int32Value
         * @function getTypeUrl
         * @memberof model.Int32Value
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Int32Value.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.Int32Value";
        };

        return Int32Value;
    })();

    model.Timestamp = (function() {

        /**
         * Properties of a Timestamp.
         * @typedef {Object} model.Timestamp.$Properties
         * @property {number|Long|null} [seconds] Timestamp seconds
         * @property {number|null} [nanos] Timestamp nanos
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a Timestamp.
         * @memberof model
         * @interface ITimestamp
         * @augments model.Timestamp.$Properties
         * @deprecated Use model.Timestamp.$Properties instead.
         */

        /**
         * Shape of a Timestamp.
         * @typedef {model.Timestamp.$Properties} model.Timestamp.$Shape
         */

        /**
         * Constructs a new Timestamp.
         * @memberof model
         * @classdesc Represents a Timestamp.
         * @constructor
         * @param {model.Timestamp.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Timestamp = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Timestamp seconds.
         * @member {number|Long} seconds
         * @memberof model.Timestamp
         * @instance
         */
        Timestamp.prototype.seconds = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Timestamp nanos.
         * @member {number} nanos
         * @memberof model.Timestamp
         * @instance
         */
        Timestamp.prototype.nanos = 0;

        /**
         * Creates a new Timestamp instance using the specified properties.
         * @function create
         * @memberof model.Timestamp
         * @static
         * @param {model.Timestamp.$Properties=} [properties] Properties to set
         * @returns {model.Timestamp} Timestamp instance
         * @type {{
         *   (properties: model.Timestamp.$Shape): model.Timestamp & model.Timestamp.$Shape;
         *   (properties?: model.Timestamp.$Properties): model.Timestamp;
         * }}
         */
        Timestamp.create = function(properties) {
            return new Timestamp(properties);
        };

        /**
         * Encodes the specified Timestamp message. Does not implicitly {@link model.Timestamp.verify|verify} messages.
         * @function encode
         * @memberof model.Timestamp
         * @static
         * @param {model.Timestamp.$Properties} message Timestamp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Timestamp.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.seconds != null && $Object.hasOwnProperty.call(message, "seconds") && (typeof message.seconds === "object" ? message.seconds.low || message.seconds.high : message.seconds !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.seconds);
            if (message.nanos != null && $Object.hasOwnProperty.call(message, "nanos") && message.nanos !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.nanos);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Timestamp message, length delimited. Does not implicitly {@link model.Timestamp.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.Timestamp
         * @static
         * @param {model.Timestamp.$Properties} message Timestamp message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Timestamp.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a Timestamp message from the specified reader or buffer.
         * @function decode
         * @memberof model.Timestamp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.Timestamp & model.Timestamp.$Shape} Timestamp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Timestamp.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.Timestamp();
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
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.seconds = value;
                        else
                            delete message.seconds;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.nanos = value;
                        else
                            delete message.nanos;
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
         * Decodes a Timestamp message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.Timestamp
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.Timestamp & model.Timestamp.$Shape} Timestamp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Timestamp.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Timestamp message.
         * @function verify
         * @memberof model.Timestamp
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Timestamp.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.seconds != null && $Object.hasOwnProperty.call(message, "seconds"))
                if (!$util.isInteger(message.seconds) && !(message.seconds && $util.isInteger(message.seconds.low) && $util.isInteger(message.seconds.high)))
                    return "seconds: integer|Long expected";
            if (message.nanos != null && $Object.hasOwnProperty.call(message, "nanos"))
                if (!$util.isInteger(message.nanos))
                    return "nanos: integer expected";
            return null;
        };

        /**
         * Creates a Timestamp message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.Timestamp
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.Timestamp} Timestamp
         */
        Timestamp.fromObject = function (object, _depth) {
            if (object instanceof $root.model.Timestamp)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.Timestamp: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.Timestamp();
            if (object.seconds != null)
                if (typeof object.seconds === "object" ? object.seconds.low || object.seconds.high : $Number(object.seconds) !== 0)
                    if ($util.Long)
                        message.seconds = $util.Long.fromValue(object.seconds, false);
                    else if (typeof object.seconds === "string")
                        message.seconds = $parseInt(object.seconds, 10);
                    else if (typeof object.seconds === "number")
                        message.seconds = object.seconds;
                    else if (typeof object.seconds === "object")
                        message.seconds = new $util.LongBits(object.seconds.low >>> 0, object.seconds.high >>> 0).toNumber();
            if (object.nanos != null)
                if ($Number(object.nanos) !== 0)
                    message.nanos = object.nanos | 0;
            return message;
        };

        /**
         * Creates a plain object from a Timestamp message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.Timestamp
         * @static
         * @param {model.Timestamp} message Timestamp
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Timestamp.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.seconds = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.seconds = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.nanos = 0;
            }
            if (message.seconds != null && $Object.hasOwnProperty.call(message, "seconds"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.seconds = typeof message.seconds === "number" ? $BigInt(message.seconds) : $util.Long.fromBits(message.seconds.low >>> 0, message.seconds.high >>> 0, false).toBigInt();
                else if (typeof message.seconds === "number")
                    object.seconds = options.longs === $String ? $String(message.seconds) : message.seconds;
                else
                    object.seconds = options.longs === $String ? $util.Long.prototype.toString.call(message.seconds) : options.longs === $Number ? new $util.LongBits(message.seconds.low >>> 0, message.seconds.high >>> 0).toNumber() : message.seconds;
            if (message.nanos != null && $Object.hasOwnProperty.call(message, "nanos"))
                object.nanos = message.nanos;
            return object;
        };

        /**
         * Converts this Timestamp to JSON.
         * @function toJSON
         * @memberof model.Timestamp
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Timestamp.prototype.toJSON = function() {
            return Timestamp.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Timestamp
         * @function getTypeUrl
         * @memberof model.Timestamp
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Timestamp.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.Timestamp";
        };

        return Timestamp;
    })();

    model.Any = (function() {

        /**
         * Properties of an Any.
         * @typedef {Object} model.Any.$Properties
         * @property {string|null} [typeUrl] Any typeUrl
         * @property {Uint8Array|null} [value] Any value
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an Any.
         * @memberof model
         * @interface IAny
         * @augments model.Any.$Properties
         * @deprecated Use model.Any.$Properties instead.
         */

        /**
         * Shape of an Any.
         * @typedef {model.Any.$Properties} model.Any.$Shape
         */

        /**
         * Constructs a new Any.
         * @memberof model
         * @classdesc Represents an Any.
         * @constructor
         * @param {model.Any.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Any = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Any typeUrl.
         * @member {string} typeUrl
         * @memberof model.Any
         * @instance
         */
        Any.prototype.typeUrl = "";

        /**
         * Any value.
         * @member {Uint8Array} value
         * @memberof model.Any
         * @instance
         */
        Any.prototype.value = $util.newBuffer([]);

        /**
         * Creates a new Any instance using the specified properties.
         * @function create
         * @memberof model.Any
         * @static
         * @param {model.Any.$Properties=} [properties] Properties to set
         * @returns {model.Any} Any instance
         * @type {{
         *   (properties: model.Any.$Shape): model.Any & model.Any.$Shape;
         *   (properties?: model.Any.$Properties): model.Any;
         * }}
         */
        Any.create = function(properties) {
            return new Any(properties);
        };

        /**
         * Encodes the specified Any message. Does not implicitly {@link model.Any.verify|verify} messages.
         * @function encode
         * @memberof model.Any
         * @static
         * @param {model.Any.$Properties} message Any message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Any.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.typeUrl != null && $Object.hasOwnProperty.call(message, "typeUrl") && message.typeUrl !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.typeUrl);
            if (message.value != null && $Object.hasOwnProperty.call(message, "value") && message.value.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.value);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Any message, length delimited. Does not implicitly {@link model.Any.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.Any
         * @static
         * @param {model.Any.$Properties} message Any message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Any.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an Any message from the specified reader or buffer.
         * @function decode
         * @memberof model.Any
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.Any & model.Any.$Shape} Any
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Any.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.Any();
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
                            message.typeUrl = value;
                        else
                            delete message.typeUrl;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.value = value;
                        else
                            delete message.value;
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
         * Decodes an Any message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.Any
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.Any & model.Any.$Shape} Any
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Any.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an Any message.
         * @function verify
         * @memberof model.Any
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Any.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.typeUrl != null && $Object.hasOwnProperty.call(message, "typeUrl"))
                if (!$util.isString(message.typeUrl))
                    return "typeUrl: string expected";
            if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
                if (!(message.value && typeof message.value.length === "number" || $util.isString(message.value)))
                    return "value: buffer expected";
            return null;
        };

        /**
         * Creates an Any message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.Any
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.Any} Any
         */
        Any.fromObject = function (object, _depth) {
            if (object instanceof $root.model.Any)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.Any: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.Any();
            if (object.typeUrl != null)
                if (typeof object.typeUrl !== "string" || object.typeUrl.length)
                    message.typeUrl = $String(object.typeUrl);
            if (object.value != null)
                if (object.value.length)
                    if (typeof object.value === "string")
                        $util.base64.decode(object.value, message.value = $util.newBuffer($util.base64.length(object.value)), 0);
                    else if (object.value.length >= 0)
                        message.value = object.value;
            return message;
        };

        /**
         * Creates a plain object from an Any message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.Any
         * @static
         * @param {model.Any} message Any
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Any.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.typeUrl = "";
                if (options.bytes === $String)
                    object.value = "";
                else {
                    object.value = [];
                    if (options.bytes !== $Array)
                        object.value = $util.newBuffer(object.value);
                }
            }
            if (message.typeUrl != null && $Object.hasOwnProperty.call(message, "typeUrl"))
                object.typeUrl = message.typeUrl;
            if (message.value != null && $Object.hasOwnProperty.call(message, "value"))
                object.value = options.bytes === $String ? $util.base64.encode(message.value, 0, message.value.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.value) : message.value;
            return object;
        };

        /**
         * Converts this Any to JSON.
         * @function toJSON
         * @memberof model.Any
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Any.prototype.toJSON = function() {
            return Any.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Any
         * @function getTypeUrl
         * @memberof model.Any
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Any.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.Any";
        };

        return Any;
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

    /**
     * Sort enum.
     * @name model.Sort
     * @enum {number}
     * @property {number} SORTASC=0 SORTASC value
     * @property {number} SORTDESC=1 SORTDESC value
     * @property {number} SORTPOPULAR=2 SORTPOPULAR value
     */
    model.Sort = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "SORTASC"] = 0;
        values[valuesById[1] = "SORTDESC"] = 1;
        values[valuesById[2] = "SORTPOPULAR"] = 2;
        return values;
    })();

    /**
     * LoadDirection enum.
     * @name model.LoadDirection
     * @enum {number}
     * @property {number} LOADDIRECTIONDOWN=0 LOADDIRECTIONDOWN value
     * @property {number} LOADDIRECTIONUP=1 LOADDIRECTIONUP value
     */
    model.LoadDirection = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "LOADDIRECTIONDOWN"] = 0;
        values[valuesById[1] = "LOADDIRECTIONUP"] = 1;
        return values;
    })();

    /**
     * RateType enum.
     * @name model.RateType
     * @enum {number}
     * @property {number} RATETYPENORMAL=0 RATETYPENORMAL value
     * @property {number} RATETYPEHATE=-1 RATETYPEHATE value
     * @property {number} RATETYPELIKE=1 RATETYPELIKE value
     */
    model.RateType = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "RATETYPENORMAL"] = 0;
        values[valuesById[-1] = "RATETYPEHATE"] = -1;
        values[valuesById[1] = "RATETYPELIKE"] = 1;
        return values;
    })();

    /**
     * ThreadStatus enum.
     * @name model.ThreadStatus
     * @enum {number}
     * @property {number} THREADSTATUSNORMAL=0 THREADSTATUSNORMAL value
     * @property {number} THREADSTATUSHIDE=1 THREADSTATUSHIDE value
     * @property {number} THREADSTATUSCOLLAPSED=2 THREADSTATUSCOLLAPSED value
     */
    model.ThreadStatus = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "THREADSTATUSNORMAL"] = 0;
        values[valuesById[1] = "THREADSTATUSHIDE"] = 1;
        values[valuesById[2] = "THREADSTATUSCOLLAPSED"] = 2;
        return values;
    })();

    /**
     * PostStatus enum.
     * @name model.PostStatus
     * @enum {number}
     * @property {number} POSTSTATUSNORMAL=0 POSTSTATUSNORMAL value
     * @property {number} POSTSTATUSCOLLAPSED=1 POSTSTATUSCOLLAPSED value
     * @property {number} POSTSTATUSKILLED=2 POSTSTATUSKILLED value
     * @property {number} POSTSTATUSHIDE=3 POSTSTATUSHIDE value
     */
    model.PostStatus = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "POSTSTATUSNORMAL"] = 0;
        values[valuesById[1] = "POSTSTATUSCOLLAPSED"] = 1;
        values[valuesById[2] = "POSTSTATUSKILLED"] = 2;
        values[valuesById[3] = "POSTSTATUSHIDE"] = 3;
        return values;
    })();

    /**
     * IdentityStatus enum.
     * @name model.IdentityStatus
     * @enum {number}
     * @property {number} IDENTITYSTATUSNORMAL=0 IDENTITYSTATUSNORMAL value
     * @property {number} IDENTITYSTATUSDELETED=1 IDENTITYSTATUSDELETED value
     * @property {number} IDENTITYSTATUSBANNED=2 IDENTITYSTATUSBANNED value
     */
    model.IdentityStatus = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "IDENTITYSTATUSNORMAL"] = 0;
        values[valuesById[1] = "IDENTITYSTATUSDELETED"] = 1;
        values[valuesById[2] = "IDENTITYSTATUSBANNED"] = 2;
        return values;
    })();

    /**
     * IdentityType enum.
     * @name model.IdentityType
     * @enum {number}
     * @property {number} IDENTITYTYPENORMAL=0 IDENTITYTYPENORMAL value
     * @property {number} IDENTITYTYPEADMIN=1 IDENTITYTYPEADMIN value
     */
    model.IdentityType = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "IDENTITYTYPENORMAL"] = 0;
        values[valuesById[1] = "IDENTITYTYPEADMIN"] = 1;
        return values;
    })();

    /**
     * UserStatus enum.
     * @name model.UserStatus
     * @enum {number}
     * @property {number} USERSTATUSNORMAL=0 USERSTATUSNORMAL value
     * @property {number} USERSTATUSREADONLY=1 USERSTATUSREADONLY value
     * @property {number} USERSTATUSBANNED=2 USERSTATUSBANNED value
     */
    model.UserStatus = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "USERSTATUSNORMAL"] = 0;
        values[valuesById[1] = "USERSTATUSREADONLY"] = 1;
        values[valuesById[2] = "USERSTATUSBANNED"] = 2;
        return values;
    })();

    /**
     * UserRole enum.
     * @name model.UserRole
     * @enum {number}
     * @property {number} USERROLENORMAL=0 USERROLENORMAL value
     * @property {number} USERROLEADMIN=1 USERROLEADMIN value
     * @property {number} USERROLESUPERADMIN=2 USERROLESUPERADMIN value
     */
    model.UserRole = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "USERROLENORMAL"] = 0;
        values[valuesById[1] = "USERROLEADMIN"] = 1;
        values[valuesById[2] = "USERROLESUPERADMIN"] = 2;
        return values;
    })();

    /**
     * NotificationType enum.
     * @name model.NotificationType
     * @enum {number}
     * @property {number} THREADREPLIED=0 THREADREPLIED value
     * @property {number} POSTREPLIED=1 POSTREPLIED value
     * @property {number} SYSTEM=2 SYSTEM value
     */
    model.NotificationType = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "THREADREPLIED"] = 0;
        values[valuesById[1] = "POSTREPLIED"] = 1;
        values[valuesById[2] = "SYSTEM"] = 2;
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

    model.Model = (function() {

        /**
         * Properties of a Model.
         * @typedef {Object} model.Model.$Properties
         * @property {number|Long|null} [id] Model id
         * @property {model.Timestamp.$Properties|null} [createdAt] Model createdAt
         * @property {model.Timestamp.$Properties|null} [updatedAt] Model updatedAt
         * @property {model.Timestamp.$Properties|null} [deletedAt] Model deletedAt
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a Model.
         * @memberof model
         * @interface IModel
         * @augments model.Model.$Properties
         * @deprecated Use model.Model.$Properties instead.
         */

        /**
         * Shape of a Model.
         * @typedef {model.Model.$Properties} model.Model.$Shape
         */

        /**
         * Constructs a new Model.
         * @memberof model
         * @classdesc Represents a Model.
         * @constructor
         * @param {model.Model.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Model = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Model id.
         * @member {number|Long} id
         * @memberof model.Model
         * @instance
         */
        Model.prototype.id = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Model createdAt.
         * @member {model.Timestamp.$Properties|null|undefined} createdAt
         * @memberof model.Model
         * @instance
         */
        Model.prototype.createdAt = null;

        /**
         * Model updatedAt.
         * @member {model.Timestamp.$Properties|null|undefined} updatedAt
         * @memberof model.Model
         * @instance
         */
        Model.prototype.updatedAt = null;

        /**
         * Model deletedAt.
         * @member {model.Timestamp.$Properties|null|undefined} deletedAt
         * @memberof model.Model
         * @instance
         */
        Model.prototype.deletedAt = null;

        /**
         * Creates a new Model instance using the specified properties.
         * @function create
         * @memberof model.Model
         * @static
         * @param {model.Model.$Properties=} [properties] Properties to set
         * @returns {model.Model} Model instance
         * @type {{
         *   (properties: model.Model.$Shape): model.Model & model.Model.$Shape;
         *   (properties?: model.Model.$Properties): model.Model;
         * }}
         */
        Model.create = function(properties) {
            return new Model(properties);
        };

        /**
         * Encodes the specified Model message. Does not implicitly {@link model.Model.verify|verify} messages.
         * @function encode
         * @memberof model.Model
         * @static
         * @param {model.Model.$Properties} message Model message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Model.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.id != null && $Object.hasOwnProperty.call(message, "id") && (typeof message.id === "object" ? message.id.low || message.id.high : message.id !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.id);
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt"))
                $root.model.Timestamp.encode(message.createdAt, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
            if (message.updatedAt != null && $Object.hasOwnProperty.call(message, "updatedAt"))
                $root.model.Timestamp.encode(message.updatedAt, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
            if (message.deletedAt != null && $Object.hasOwnProperty.call(message, "deletedAt"))
                $root.model.Timestamp.encode(message.deletedAt, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Model message, length delimited. Does not implicitly {@link model.Model.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.Model
         * @static
         * @param {model.Model.$Properties} message Model message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Model.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a Model message from the specified reader or buffer.
         * @function decode
         * @memberof model.Model
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.Model & model.Model.$Shape} Model
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Model.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.Model();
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
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.id = value;
                        else
                            delete message.id;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        message.createdAt = $root.model.Timestamp.decode(reader, reader.uint32(), $undefined, _depth + 1, message.createdAt);
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        message.updatedAt = $root.model.Timestamp.decode(reader, reader.uint32(), $undefined, _depth + 1, message.updatedAt);
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        message.deletedAt = $root.model.Timestamp.decode(reader, reader.uint32(), $undefined, _depth + 1, message.deletedAt);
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
         * Decodes a Model message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.Model
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.Model & model.Model.$Shape} Model
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Model.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Model message.
         * @function verify
         * @memberof model.Model
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Model.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt")) {
                let error = $root.model.Timestamp.verify(message.createdAt, _depth + 1);
                if (error)
                    return "createdAt." + error;
            }
            if (message.updatedAt != null && $Object.hasOwnProperty.call(message, "updatedAt")) {
                let error = $root.model.Timestamp.verify(message.updatedAt, _depth + 1);
                if (error)
                    return "updatedAt." + error;
            }
            if (message.deletedAt != null && $Object.hasOwnProperty.call(message, "deletedAt")) {
                let error = $root.model.Timestamp.verify(message.deletedAt, _depth + 1);
                if (error)
                    return "deletedAt." + error;
            }
            return null;
        };

        /**
         * Creates a Model message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.Model
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.Model} Model
         */
        Model.fromObject = function (object, _depth) {
            if (object instanceof $root.model.Model)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.Model: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.Model();
            if (object.id != null)
                if (typeof object.id === "object" ? object.id.low || object.id.high : $Number(object.id) !== 0)
                    if ($util.Long)
                        message.id = $util.Long.fromValue(object.id, true);
                    else if (typeof object.id === "string")
                        message.id = $parseInt(object.id, 10);
                    else if (typeof object.id === "number")
                        message.id = object.id;
                    else if (typeof object.id === "object")
                        message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber(true);
            if (object.createdAt != null) {
                if (!$util.isObject(object.createdAt))
                    throw $TypeError(".model.Model.createdAt: object expected");
                message.createdAt = $root.model.Timestamp.fromObject(object.createdAt, _depth + 1);
            }
            if (object.updatedAt != null) {
                if (!$util.isObject(object.updatedAt))
                    throw $TypeError(".model.Model.updatedAt: object expected");
                message.updatedAt = $root.model.Timestamp.fromObject(object.updatedAt, _depth + 1);
            }
            if (object.deletedAt != null) {
                if (!$util.isObject(object.deletedAt))
                    throw $TypeError(".model.Model.deletedAt: object expected");
                message.deletedAt = $root.model.Timestamp.fromObject(object.deletedAt, _depth + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a Model message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.Model
         * @static
         * @param {model.Model} message Model
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Model.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.id = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.id = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.createdAt = null;
                object.updatedAt = null;
                object.deletedAt = null;
            }
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.id = typeof message.id === "number" ? $BigInt(message.id) : $util.Long.fromBits(message.id.low >>> 0, message.id.high >>> 0, true).toBigInt();
                else if (typeof message.id === "number")
                    object.id = options.longs === $String ? $String(message.id) : message.id;
                else
                    object.id = options.longs === $String ? $util.Long.prototype.toString.call(message.id) : options.longs === $Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber(true) : message.id;
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt"))
                object.createdAt = $root.model.Timestamp.toObject(message.createdAt, options, _depth + 1);
            if (message.updatedAt != null && $Object.hasOwnProperty.call(message, "updatedAt"))
                object.updatedAt = $root.model.Timestamp.toObject(message.updatedAt, options, _depth + 1);
            if (message.deletedAt != null && $Object.hasOwnProperty.call(message, "deletedAt"))
                object.deletedAt = $root.model.Timestamp.toObject(message.deletedAt, options, _depth + 1);
            return object;
        };

        /**
         * Converts this Model to JSON.
         * @function toJSON
         * @memberof model.Model
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Model.prototype.toJSON = function() {
            return Model.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Model
         * @function getTypeUrl
         * @memberof model.Model
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Model.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.Model";
        };

        return Model;
    })();

    model.Identity = (function() {

        /**
         * Properties of an Identity.
         * @typedef {Object} model.Identity.$Properties
         * @property {model.Model.$Properties|null} [model] Identity model
         * @property {number|Long|null} [userId] Identity userId
         * @property {string|null} [code] Identity code
         * @property {model.IdentityStatus|null} [status] Identity status
         * @property {model.IdentityType|null} [type] Identity type
         * @property {boolean|null} [isActive] Identity isActive
         * @property {string|null} [remark] Identity remark
         * @property {boolean|null} [isSpecial] Identity isSpecial
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an Identity.
         * @memberof model
         * @interface IIdentity
         * @augments model.Identity.$Properties
         * @deprecated Use model.Identity.$Properties instead.
         */

        /**
         * Shape of an Identity.
         * @typedef {model.Identity.$Properties} model.Identity.$Shape
         */

        /**
         * Constructs a new Identity.
         * @memberof model
         * @classdesc Represents an Identity.
         * @constructor
         * @param {model.Identity.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Identity = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Identity model.
         * @member {model.Model.$Properties|null|undefined} model
         * @memberof model.Identity
         * @instance
         */
        Identity.prototype.model = null;

        /**
         * Identity userId.
         * @member {number|Long} userId
         * @memberof model.Identity
         * @instance
         */
        Identity.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Identity code.
         * @member {string} code
         * @memberof model.Identity
         * @instance
         */
        Identity.prototype.code = "";

        /**
         * Identity status.
         * @member {model.IdentityStatus} status
         * @memberof model.Identity
         * @instance
         */
        Identity.prototype.status = 0;

        /**
         * Identity type.
         * @member {model.IdentityType} type
         * @memberof model.Identity
         * @instance
         */
        Identity.prototype.type = 0;

        /**
         * Identity isActive.
         * @member {boolean} isActive
         * @memberof model.Identity
         * @instance
         */
        Identity.prototype.isActive = false;

        /**
         * Identity remark.
         * @member {string} remark
         * @memberof model.Identity
         * @instance
         */
        Identity.prototype.remark = "";

        /**
         * Identity isSpecial.
         * @member {boolean} isSpecial
         * @memberof model.Identity
         * @instance
         */
        Identity.prototype.isSpecial = false;

        /**
         * Creates a new Identity instance using the specified properties.
         * @function create
         * @memberof model.Identity
         * @static
         * @param {model.Identity.$Properties=} [properties] Properties to set
         * @returns {model.Identity} Identity instance
         * @type {{
         *   (properties: model.Identity.$Shape): model.Identity & model.Identity.$Shape;
         *   (properties?: model.Identity.$Properties): model.Identity;
         * }}
         */
        Identity.create = function(properties) {
            return new Identity(properties);
        };

        /**
         * Encodes the specified Identity message. Does not implicitly {@link model.Identity.verify|verify} messages.
         * @function encode
         * @memberof model.Identity
         * @static
         * @param {model.Identity.$Properties} message Identity message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Identity.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                $root.model.Model.encode(message.model, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId") && (typeof message.userId === "object" ? message.userId.low || message.userId.high : message.userId !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.userId);
            if (message.code != null && $Object.hasOwnProperty.call(message, "code") && message.code !== "")
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.code);
            if (message.status != null && $Object.hasOwnProperty.call(message, "status") && message.status !== 0)
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.status);
            if (message.type != null && $Object.hasOwnProperty.call(message, "type") && message.type !== 0)
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.type);
            if (message.isActive != null && $Object.hasOwnProperty.call(message, "isActive") && message.isActive !== false)
                writer.uint32(/* id 6, wireType 0 =*/48).bool(message.isActive);
            if (message.remark != null && $Object.hasOwnProperty.call(message, "remark") && message.remark !== "")
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.remark);
            if (message.isSpecial != null && $Object.hasOwnProperty.call(message, "isSpecial") && message.isSpecial !== false)
                writer.uint32(/* id 8, wireType 0 =*/64).bool(message.isSpecial);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Identity message, length delimited. Does not implicitly {@link model.Identity.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.Identity
         * @static
         * @param {model.Identity.$Properties} message Identity message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Identity.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an Identity message from the specified reader or buffer.
         * @function decode
         * @memberof model.Identity
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.Identity & model.Identity.$Shape} Identity
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Identity.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.Identity();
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
                        message.model = $root.model.Model.decode(reader, reader.uint32(), $undefined, _depth + 1, message.model);
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.userId = value;
                        else
                            delete message.userId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.code = value;
                        else
                            delete message.code;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.status = value;
                        else
                            delete message.status;
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.type = value;
                        else
                            delete message.type;
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isActive = value;
                        else
                            delete message.isActive;
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.remark = value;
                        else
                            delete message.remark;
                        continue;
                    }
                case 8: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isSpecial = value;
                        else
                            delete message.isSpecial;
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
         * Decodes an Identity message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.Identity
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.Identity & model.Identity.$Shape} Identity
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Identity.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an Identity message.
         * @function verify
         * @memberof model.Identity
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Identity.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.model != null && $Object.hasOwnProperty.call(message, "model")) {
                let error = $root.model.Model.verify(message.model, _depth + 1);
                if (error)
                    return "model." + error;
            }
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.code != null && $Object.hasOwnProperty.call(message, "code"))
                if (!$util.isString(message.code))
                    return "code: string expected";
            if (message.status != null && $Object.hasOwnProperty.call(message, "status"))
                if (typeof message.status !== "number" || (message.status | 0) !== message.status)
                    return "status: enum value expected";
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                if (typeof message.type !== "number" || (message.type | 0) !== message.type)
                    return "type: enum value expected";
            if (message.isActive != null && $Object.hasOwnProperty.call(message, "isActive"))
                if (typeof message.isActive !== "boolean")
                    return "isActive: boolean expected";
            if (message.remark != null && $Object.hasOwnProperty.call(message, "remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            if (message.isSpecial != null && $Object.hasOwnProperty.call(message, "isSpecial"))
                if (typeof message.isSpecial !== "boolean")
                    return "isSpecial: boolean expected";
            return null;
        };

        /**
         * Creates an Identity message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.Identity
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.Identity} Identity
         */
        Identity.fromObject = function (object, _depth) {
            if (object instanceof $root.model.Identity)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.Identity: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.Identity();
            if (object.model != null) {
                if (!$util.isObject(object.model))
                    throw $TypeError(".model.Identity.model: object expected");
                message.model = $root.model.Model.fromObject(object.model, _depth + 1);
            }
            if (object.userId != null)
                if (typeof object.userId === "object" ? object.userId.low || object.userId.high : $Number(object.userId) !== 0)
                    if ($util.Long)
                        message.userId = $util.Long.fromValue(object.userId, true);
                    else if (typeof object.userId === "string")
                        message.userId = $parseInt(object.userId, 10);
                    else if (typeof object.userId === "number")
                        message.userId = object.userId;
                    else if (typeof object.userId === "object")
                        message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber(true);
            if (object.code != null)
                if (typeof object.code !== "string" || object.code.length)
                    message.code = $String(object.code);
            if (object.status !== 0 && (typeof object.status !== "string" || $root.model.IdentityStatus[object.status] !== 0))
                switch (object.status) {
                case "IDENTITYSTATUSNORMAL":
                case 0:
                    message.status = 0;
                    break;
                case "IDENTITYSTATUSDELETED":
                case 1:
                    message.status = 1;
                    break;
                case "IDENTITYSTATUSBANNED":
                case 2:
                    message.status = 2;
                    break;
                default:
                    if (typeof object.status === "number" && (object.status | 0) === object.status)
                        message.status = object.status;
                }
            if (object.type !== 0 && (typeof object.type !== "string" || $root.model.IdentityType[object.type] !== 0))
                switch (object.type) {
                case "IDENTITYTYPENORMAL":
                case 0:
                    message.type = 0;
                    break;
                case "IDENTITYTYPEADMIN":
                case 1:
                    message.type = 1;
                    break;
                default:
                    if (typeof object.type === "number" && (object.type | 0) === object.type)
                        message.type = object.type;
                }
            if (object.isActive != null)
                if (object.isActive)
                    message.isActive = $Boolean(object.isActive);
            if (object.remark != null)
                if (typeof object.remark !== "string" || object.remark.length)
                    message.remark = $String(object.remark);
            if (object.isSpecial != null)
                if (object.isSpecial)
                    message.isSpecial = $Boolean(object.isSpecial);
            return message;
        };

        /**
         * Creates a plain object from an Identity message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.Identity
         * @static
         * @param {model.Identity} message Identity
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Identity.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.model = null;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.userId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.userId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.code = "";
                object.status = options.enums === $String ? "IDENTITYSTATUSNORMAL" : 0;
                object.type = options.enums === $String ? "IDENTITYTYPENORMAL" : 0;
                object.isActive = false;
                object.remark = "";
                object.isSpecial = false;
            }
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                object.model = $root.model.Model.toObject(message.model, options, _depth + 1);
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.userId = typeof message.userId === "number" ? $BigInt(message.userId) : $util.Long.fromBits(message.userId.low >>> 0, message.userId.high >>> 0, true).toBigInt();
                else if (typeof message.userId === "number")
                    object.userId = options.longs === $String ? $String(message.userId) : message.userId;
                else
                    object.userId = options.longs === $String ? $util.Long.prototype.toString.call(message.userId) : options.longs === $Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber(true) : message.userId;
            if (message.code != null && $Object.hasOwnProperty.call(message, "code"))
                object.code = message.code;
            if (message.status != null && $Object.hasOwnProperty.call(message, "status"))
                object.status = options.enums === $String ? $root.model.IdentityStatus[message.status] === $undefined ? message.status : $root.model.IdentityStatus[message.status] : message.status;
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                object.type = options.enums === $String ? $root.model.IdentityType[message.type] === $undefined ? message.type : $root.model.IdentityType[message.type] : message.type;
            if (message.isActive != null && $Object.hasOwnProperty.call(message, "isActive"))
                object.isActive = message.isActive;
            if (message.remark != null && $Object.hasOwnProperty.call(message, "remark"))
                object.remark = message.remark;
            if (message.isSpecial != null && $Object.hasOwnProperty.call(message, "isSpecial"))
                object.isSpecial = message.isSpecial;
            return object;
        };

        /**
         * Converts this Identity to JSON.
         * @function toJSON
         * @memberof model.Identity
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Identity.prototype.toJSON = function() {
            return Identity.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Identity
         * @function getTypeUrl
         * @memberof model.Identity
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Identity.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.Identity";
        };

        return Identity;
    })();

    model.Category = (function() {

        /**
         * Properties of a Category.
         * @typedef {Object} model.Category.$Properties
         * @property {model.Model.$Properties|null} [model] Category model
         * @property {string|null} [name] Category name
         * @property {number|null} [rank] Category rank
         * @property {model.Int32Value.$Properties|null} [openTime] Category openTime
         * @property {model.Int32Value.$Properties|null} [closeTime] Category closeTime
         * @property {model.BoolValue.$Properties|null} [isAlice] Category isAlice
         * @property {model.BoolValue.$Properties|null} [hideInTimeline] Category hideInTimeline
         * @property {model.BoolValue.$Properties|null} [disableHate] Category disableHate
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a Category.
         * @memberof model
         * @interface ICategory
         * @augments model.Category.$Properties
         * @deprecated Use model.Category.$Properties instead.
         */

        /**
         * Shape of a Category.
         * @typedef {model.Category.$Properties} model.Category.$Shape
         */

        /**
         * Constructs a new Category.
         * @memberof model
         * @classdesc Represents a Category.
         * @constructor
         * @param {model.Category.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Category = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Category model.
         * @member {model.Model.$Properties|null|undefined} model
         * @memberof model.Category
         * @instance
         */
        Category.prototype.model = null;

        /**
         * Category name.
         * @member {string} name
         * @memberof model.Category
         * @instance
         */
        Category.prototype.name = "";

        /**
         * Category rank.
         * @member {number} rank
         * @memberof model.Category
         * @instance
         */
        Category.prototype.rank = 0;

        /**
         * Category openTime.
         * @member {model.Int32Value.$Properties|null|undefined} openTime
         * @memberof model.Category
         * @instance
         */
        Category.prototype.openTime = null;

        /**
         * Category closeTime.
         * @member {model.Int32Value.$Properties|null|undefined} closeTime
         * @memberof model.Category
         * @instance
         */
        Category.prototype.closeTime = null;

        /**
         * Category isAlice.
         * @member {model.BoolValue.$Properties|null|undefined} isAlice
         * @memberof model.Category
         * @instance
         */
        Category.prototype.isAlice = null;

        /**
         * Category hideInTimeline.
         * @member {model.BoolValue.$Properties|null|undefined} hideInTimeline
         * @memberof model.Category
         * @instance
         */
        Category.prototype.hideInTimeline = null;

        /**
         * Category disableHate.
         * @member {model.BoolValue.$Properties|null|undefined} disableHate
         * @memberof model.Category
         * @instance
         */
        Category.prototype.disableHate = null;

        /**
         * Creates a new Category instance using the specified properties.
         * @function create
         * @memberof model.Category
         * @static
         * @param {model.Category.$Properties=} [properties] Properties to set
         * @returns {model.Category} Category instance
         * @type {{
         *   (properties: model.Category.$Shape): model.Category & model.Category.$Shape;
         *   (properties?: model.Category.$Properties): model.Category;
         * }}
         */
        Category.create = function(properties) {
            return new Category(properties);
        };

        /**
         * Encodes the specified Category message. Does not implicitly {@link model.Category.verify|verify} messages.
         * @function encode
         * @memberof model.Category
         * @static
         * @param {model.Category.$Properties} message Category message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Category.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                $root.model.Model.encode(message.model, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.name != null && $Object.hasOwnProperty.call(message, "name") && message.name !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
            if (message.rank != null && $Object.hasOwnProperty.call(message, "rank") && message.rank !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.rank);
            if (message.openTime != null && $Object.hasOwnProperty.call(message, "openTime"))
                $root.model.Int32Value.encode(message.openTime, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
            if (message.closeTime != null && $Object.hasOwnProperty.call(message, "closeTime"))
                $root.model.Int32Value.encode(message.closeTime, writer.uint32(/* id 5, wireType 2 =*/42).fork(), _depth + 1).ldelim();
            if (message.isAlice != null && $Object.hasOwnProperty.call(message, "isAlice"))
                $root.model.BoolValue.encode(message.isAlice, writer.uint32(/* id 6, wireType 2 =*/50).fork(), _depth + 1).ldelim();
            if (message.hideInTimeline != null && $Object.hasOwnProperty.call(message, "hideInTimeline"))
                $root.model.BoolValue.encode(message.hideInTimeline, writer.uint32(/* id 7, wireType 2 =*/58).fork(), _depth + 1).ldelim();
            if (message.disableHate != null && $Object.hasOwnProperty.call(message, "disableHate"))
                $root.model.BoolValue.encode(message.disableHate, writer.uint32(/* id 8, wireType 2 =*/66).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Category message, length delimited. Does not implicitly {@link model.Category.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.Category
         * @static
         * @param {model.Category.$Properties} message Category message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Category.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a Category message from the specified reader or buffer.
         * @function decode
         * @memberof model.Category
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.Category & model.Category.$Shape} Category
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Category.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.Category();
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
                        message.model = $root.model.Model.decode(reader, reader.uint32(), $undefined, _depth + 1, message.model);
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.name = value;
                        else
                            delete message.name;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.rank = value;
                        else
                            delete message.rank;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        message.openTime = $root.model.Int32Value.decode(reader, reader.uint32(), $undefined, _depth + 1, message.openTime);
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        message.closeTime = $root.model.Int32Value.decode(reader, reader.uint32(), $undefined, _depth + 1, message.closeTime);
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        message.isAlice = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.isAlice);
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        message.hideInTimeline = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.hideInTimeline);
                        continue;
                    }
                case 8: {
                        if (wireType !== 2)
                            break;
                        message.disableHate = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.disableHate);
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
         * Decodes a Category message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.Category
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.Category & model.Category.$Shape} Category
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Category.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Category message.
         * @function verify
         * @memberof model.Category
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Category.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.model != null && $Object.hasOwnProperty.call(message, "model")) {
                let error = $root.model.Model.verify(message.model, _depth + 1);
                if (error)
                    return "model." + error;
            }
            if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.rank != null && $Object.hasOwnProperty.call(message, "rank"))
                if (!$util.isInteger(message.rank))
                    return "rank: integer expected";
            if (message.openTime != null && $Object.hasOwnProperty.call(message, "openTime")) {
                let error = $root.model.Int32Value.verify(message.openTime, _depth + 1);
                if (error)
                    return "openTime." + error;
            }
            if (message.closeTime != null && $Object.hasOwnProperty.call(message, "closeTime")) {
                let error = $root.model.Int32Value.verify(message.closeTime, _depth + 1);
                if (error)
                    return "closeTime." + error;
            }
            if (message.isAlice != null && $Object.hasOwnProperty.call(message, "isAlice")) {
                let error = $root.model.BoolValue.verify(message.isAlice, _depth + 1);
                if (error)
                    return "isAlice." + error;
            }
            if (message.hideInTimeline != null && $Object.hasOwnProperty.call(message, "hideInTimeline")) {
                let error = $root.model.BoolValue.verify(message.hideInTimeline, _depth + 1);
                if (error)
                    return "hideInTimeline." + error;
            }
            if (message.disableHate != null && $Object.hasOwnProperty.call(message, "disableHate")) {
                let error = $root.model.BoolValue.verify(message.disableHate, _depth + 1);
                if (error)
                    return "disableHate." + error;
            }
            return null;
        };

        /**
         * Creates a Category message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.Category
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.Category} Category
         */
        Category.fromObject = function (object, _depth) {
            if (object instanceof $root.model.Category)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.Category: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.Category();
            if (object.model != null) {
                if (!$util.isObject(object.model))
                    throw $TypeError(".model.Category.model: object expected");
                message.model = $root.model.Model.fromObject(object.model, _depth + 1);
            }
            if (object.name != null)
                if (typeof object.name !== "string" || object.name.length)
                    message.name = $String(object.name);
            if (object.rank != null)
                if ($Number(object.rank) !== 0)
                    message.rank = object.rank | 0;
            if (object.openTime != null) {
                if (!$util.isObject(object.openTime))
                    throw $TypeError(".model.Category.openTime: object expected");
                message.openTime = $root.model.Int32Value.fromObject(object.openTime, _depth + 1);
            }
            if (object.closeTime != null) {
                if (!$util.isObject(object.closeTime))
                    throw $TypeError(".model.Category.closeTime: object expected");
                message.closeTime = $root.model.Int32Value.fromObject(object.closeTime, _depth + 1);
            }
            if (object.isAlice != null) {
                if (!$util.isObject(object.isAlice))
                    throw $TypeError(".model.Category.isAlice: object expected");
                message.isAlice = $root.model.BoolValue.fromObject(object.isAlice, _depth + 1);
            }
            if (object.hideInTimeline != null) {
                if (!$util.isObject(object.hideInTimeline))
                    throw $TypeError(".model.Category.hideInTimeline: object expected");
                message.hideInTimeline = $root.model.BoolValue.fromObject(object.hideInTimeline, _depth + 1);
            }
            if (object.disableHate != null) {
                if (!$util.isObject(object.disableHate))
                    throw $TypeError(".model.Category.disableHate: object expected");
                message.disableHate = $root.model.BoolValue.fromObject(object.disableHate, _depth + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a Category message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.Category
         * @static
         * @param {model.Category} message Category
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Category.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.model = null;
                object.name = "";
                object.rank = 0;
                object.openTime = null;
                object.closeTime = null;
                object.isAlice = null;
                object.hideInTimeline = null;
                object.disableHate = null;
            }
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                object.model = $root.model.Model.toObject(message.model, options, _depth + 1);
            if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                object.name = message.name;
            if (message.rank != null && $Object.hasOwnProperty.call(message, "rank"))
                object.rank = message.rank;
            if (message.openTime != null && $Object.hasOwnProperty.call(message, "openTime"))
                object.openTime = $root.model.Int32Value.toObject(message.openTime, options, _depth + 1);
            if (message.closeTime != null && $Object.hasOwnProperty.call(message, "closeTime"))
                object.closeTime = $root.model.Int32Value.toObject(message.closeTime, options, _depth + 1);
            if (message.isAlice != null && $Object.hasOwnProperty.call(message, "isAlice"))
                object.isAlice = $root.model.BoolValue.toObject(message.isAlice, options, _depth + 1);
            if (message.hideInTimeline != null && $Object.hasOwnProperty.call(message, "hideInTimeline"))
                object.hideInTimeline = $root.model.BoolValue.toObject(message.hideInTimeline, options, _depth + 1);
            if (message.disableHate != null && $Object.hasOwnProperty.call(message, "disableHate"))
                object.disableHate = $root.model.BoolValue.toObject(message.disableHate, options, _depth + 1);
            return object;
        };

        /**
         * Converts this Category to JSON.
         * @function toJSON
         * @memberof model.Category
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Category.prototype.toJSON = function() {
            return Category.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Category
         * @function getTypeUrl
         * @memberof model.Category
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Category.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.Category";
        };

        return Category;
    })();

    model.Tag = (function() {

        /**
         * Properties of a Tag.
         * @typedef {Object} model.Tag.$Properties
         * @property {model.Model.$Properties|null} [model] Tag model
         * @property {string|null} [name] Tag name
         * @property {number|Long|null} [color] Tag color
         * @property {model.BoolValue.$Properties|null} [hide] Tag hide
         * @property {model.BoolValue.$Properties|null} [browsable] Tag browsable
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a Tag.
         * @memberof model
         * @interface ITag
         * @augments model.Tag.$Properties
         * @deprecated Use model.Tag.$Properties instead.
         */

        /**
         * Shape of a Tag.
         * @typedef {model.Tag.$Properties} model.Tag.$Shape
         */

        /**
         * Constructs a new Tag.
         * @memberof model
         * @classdesc Represents a Tag.
         * @constructor
         * @param {model.Tag.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Tag = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Tag model.
         * @member {model.Model.$Properties|null|undefined} model
         * @memberof model.Tag
         * @instance
         */
        Tag.prototype.model = null;

        /**
         * Tag name.
         * @member {string} name
         * @memberof model.Tag
         * @instance
         */
        Tag.prototype.name = "";

        /**
         * Tag color.
         * @member {number|Long} color
         * @memberof model.Tag
         * @instance
         */
        Tag.prototype.color = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Tag hide.
         * @member {model.BoolValue.$Properties|null|undefined} hide
         * @memberof model.Tag
         * @instance
         */
        Tag.prototype.hide = null;

        /**
         * Tag browsable.
         * @member {model.BoolValue.$Properties|null|undefined} browsable
         * @memberof model.Tag
         * @instance
         */
        Tag.prototype.browsable = null;

        /**
         * Creates a new Tag instance using the specified properties.
         * @function create
         * @memberof model.Tag
         * @static
         * @param {model.Tag.$Properties=} [properties] Properties to set
         * @returns {model.Tag} Tag instance
         * @type {{
         *   (properties: model.Tag.$Shape): model.Tag & model.Tag.$Shape;
         *   (properties?: model.Tag.$Properties): model.Tag;
         * }}
         */
        Tag.create = function(properties) {
            return new Tag(properties);
        };

        /**
         * Encodes the specified Tag message. Does not implicitly {@link model.Tag.verify|verify} messages.
         * @function encode
         * @memberof model.Tag
         * @static
         * @param {model.Tag.$Properties} message Tag message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Tag.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                $root.model.Model.encode(message.model, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.name != null && $Object.hasOwnProperty.call(message, "name") && message.name !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
            if (message.color != null && $Object.hasOwnProperty.call(message, "color") && (typeof message.color === "object" ? message.color.low || message.color.high : message.color !== 0))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.color);
            if (message.hide != null && $Object.hasOwnProperty.call(message, "hide"))
                $root.model.BoolValue.encode(message.hide, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
            if (message.browsable != null && $Object.hasOwnProperty.call(message, "browsable"))
                $root.model.BoolValue.encode(message.browsable, writer.uint32(/* id 5, wireType 2 =*/42).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Tag message, length delimited. Does not implicitly {@link model.Tag.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.Tag
         * @static
         * @param {model.Tag.$Properties} message Tag message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Tag.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a Tag message from the specified reader or buffer.
         * @function decode
         * @memberof model.Tag
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.Tag & model.Tag.$Shape} Tag
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Tag.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.Tag();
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
                        message.model = $root.model.Model.decode(reader, reader.uint32(), $undefined, _depth + 1, message.model);
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.name = value;
                        else
                            delete message.name;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.color = value;
                        else
                            delete message.color;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        message.hide = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.hide);
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        message.browsable = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.browsable);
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
         * Decodes a Tag message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.Tag
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.Tag & model.Tag.$Shape} Tag
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Tag.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Tag message.
         * @function verify
         * @memberof model.Tag
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Tag.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.model != null && $Object.hasOwnProperty.call(message, "model")) {
                let error = $root.model.Model.verify(message.model, _depth + 1);
                if (error)
                    return "model." + error;
            }
            if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.color != null && $Object.hasOwnProperty.call(message, "color"))
                if (!$util.isInteger(message.color) && !(message.color && $util.isInteger(message.color.low) && $util.isInteger(message.color.high)))
                    return "color: integer|Long expected";
            if (message.hide != null && $Object.hasOwnProperty.call(message, "hide")) {
                let error = $root.model.BoolValue.verify(message.hide, _depth + 1);
                if (error)
                    return "hide." + error;
            }
            if (message.browsable != null && $Object.hasOwnProperty.call(message, "browsable")) {
                let error = $root.model.BoolValue.verify(message.browsable, _depth + 1);
                if (error)
                    return "browsable." + error;
            }
            return null;
        };

        /**
         * Creates a Tag message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.Tag
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.Tag} Tag
         */
        Tag.fromObject = function (object, _depth) {
            if (object instanceof $root.model.Tag)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.Tag: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.Tag();
            if (object.model != null) {
                if (!$util.isObject(object.model))
                    throw $TypeError(".model.Tag.model: object expected");
                message.model = $root.model.Model.fromObject(object.model, _depth + 1);
            }
            if (object.name != null)
                if (typeof object.name !== "string" || object.name.length)
                    message.name = $String(object.name);
            if (object.color != null)
                if (typeof object.color === "object" ? object.color.low || object.color.high : $Number(object.color) !== 0)
                    if ($util.Long)
                        message.color = $util.Long.fromValue(object.color, false);
                    else if (typeof object.color === "string")
                        message.color = $parseInt(object.color, 10);
                    else if (typeof object.color === "number")
                        message.color = object.color;
                    else if (typeof object.color === "object")
                        message.color = new $util.LongBits(object.color.low >>> 0, object.color.high >>> 0).toNumber();
            if (object.hide != null) {
                if (!$util.isObject(object.hide))
                    throw $TypeError(".model.Tag.hide: object expected");
                message.hide = $root.model.BoolValue.fromObject(object.hide, _depth + 1);
            }
            if (object.browsable != null) {
                if (!$util.isObject(object.browsable))
                    throw $TypeError(".model.Tag.browsable: object expected");
                message.browsable = $root.model.BoolValue.fromObject(object.browsable, _depth + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a Tag message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.Tag
         * @static
         * @param {model.Tag} message Tag
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Tag.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.model = null;
                object.name = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.color = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.color = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.hide = null;
                object.browsable = null;
            }
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                object.model = $root.model.Model.toObject(message.model, options, _depth + 1);
            if (message.name != null && $Object.hasOwnProperty.call(message, "name"))
                object.name = message.name;
            if (message.color != null && $Object.hasOwnProperty.call(message, "color"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.color = typeof message.color === "number" ? $BigInt(message.color) : $util.Long.fromBits(message.color.low >>> 0, message.color.high >>> 0, false).toBigInt();
                else if (typeof message.color === "number")
                    object.color = options.longs === $String ? $String(message.color) : message.color;
                else
                    object.color = options.longs === $String ? $util.Long.prototype.toString.call(message.color) : options.longs === $Number ? new $util.LongBits(message.color.low >>> 0, message.color.high >>> 0).toNumber() : message.color;
            if (message.hide != null && $Object.hasOwnProperty.call(message, "hide"))
                object.hide = $root.model.BoolValue.toObject(message.hide, options, _depth + 1);
            if (message.browsable != null && $Object.hasOwnProperty.call(message, "browsable"))
                object.browsable = $root.model.BoolValue.toObject(message.browsable, options, _depth + 1);
            return object;
        };

        /**
         * Converts this Tag to JSON.
         * @function toJSON
         * @memberof model.Tag
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Tag.prototype.toJSON = function() {
            return Tag.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Tag
         * @function getTypeUrl
         * @memberof model.Tag
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Tag.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.Tag";
        };

        return Tag;
    })();

    model.Thread = (function() {

        /**
         * Properties of a Thread.
         * @typedef {Object} model.Thread.$Properties
         * @property {model.Model.$Properties|null} [model] Thread model
         * @property {string|null} [title] Thread title
         * @property {number|Long|null} [categoryId] Thread categoryId
         * @property {model.Category.$Properties|null} [category] Thread category
         * @property {Array.<model.Tag.$Properties>|null} [tags] Thread tags
         * @property {string|null} [identityCode] Thread identityCode
         * @property {string|null} [content] Thread content
         * @property {number|Long|null} [viewCount] Thread viewCount
         * @property {number|Long|null} [likeCount] Thread likeCount
         * @property {number|Long|null} [hateCount] Thread hateCount
         * @property {number|Long|null} [replyCount] Thread replyCount
         * @property {boolean|null} [isTop] Thread isTop
         * @property {boolean|null} [isFav] Thread isFav
         * @property {boolean|null} [isLike] Thread isLike
         * @property {boolean|null} [isHate] Thread isHate
         * @property {model.ThreadStatus|null} [status] Thread status
         * @property {number|Long|null} [lastReplyAt] Thread lastReplyAt
         * @property {model.Identity.$Properties|null} [identity] Thread identity
         * @property {boolean|null} [isSage] Thread isSage
         * @property {boolean|null} [isReadOnly] Thread isReadOnly
         * @property {boolean|null} [hideInTimeline] Thread hideInTimeline
         * @property {model.BoolValue.$Properties|null} [isAlice] Thread isAlice
         * @property {model.UInt64Value.$Properties|null} [lastRead] Thread lastRead
         * @property {boolean|null} [hasRead] Thread hasRead
         * @property {number|Long|null} [appreciationCount] Thread appreciationCount
         * @property {boolean|null} [isAppreciated] Thread isAppreciated
         * @property {boolean|null} [canDelete] Thread canDelete
         * @property {boolean|null} [hasPopular] Thread hasPopular
         * @property {string|null} [remark] Thread remark
         * @property {string|null} [preview] Thread preview
         * @property {model.BoolValue.$Properties|null} [disableHate] Thread disableHate
         * @property {string|null} [hideReason] Thread hideReason
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a Thread.
         * @memberof model
         * @interface IThread
         * @augments model.Thread.$Properties
         * @deprecated Use model.Thread.$Properties instead.
         */

        /**
         * Shape of a Thread.
         * @typedef {model.Thread.$Properties} model.Thread.$Shape
         */

        /**
         * Constructs a new Thread.
         * @memberof model
         * @classdesc Represents a Thread.
         * @constructor
         * @param {model.Thread.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Thread = function (properties) {
            this.tags = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Thread model.
         * @member {model.Model.$Properties|null|undefined} model
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.model = null;

        /**
         * Thread title.
         * @member {string} title
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.title = "";

        /**
         * Thread categoryId.
         * @member {number|Long} categoryId
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.categoryId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Thread category.
         * @member {model.Category.$Properties|null|undefined} category
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.category = null;

        /**
         * Thread tags.
         * @member {Array.<model.Tag.$Properties>} tags
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.tags = $util.emptyArray;

        /**
         * Thread identityCode.
         * @member {string} identityCode
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.identityCode = "";

        /**
         * Thread content.
         * @member {string} content
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.content = "";

        /**
         * Thread viewCount.
         * @member {number|Long} viewCount
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.viewCount = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Thread likeCount.
         * @member {number|Long} likeCount
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.likeCount = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Thread hateCount.
         * @member {number|Long} hateCount
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.hateCount = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Thread replyCount.
         * @member {number|Long} replyCount
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.replyCount = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Thread isTop.
         * @member {boolean} isTop
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.isTop = false;

        /**
         * Thread isFav.
         * @member {boolean} isFav
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.isFav = false;

        /**
         * Thread isLike.
         * @member {boolean} isLike
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.isLike = false;

        /**
         * Thread isHate.
         * @member {boolean} isHate
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.isHate = false;

        /**
         * Thread status.
         * @member {model.ThreadStatus} status
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.status = 0;

        /**
         * Thread lastReplyAt.
         * @member {number|Long} lastReplyAt
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.lastReplyAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Thread identity.
         * @member {model.Identity.$Properties|null|undefined} identity
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.identity = null;

        /**
         * Thread isSage.
         * @member {boolean} isSage
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.isSage = false;

        /**
         * Thread isReadOnly.
         * @member {boolean} isReadOnly
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.isReadOnly = false;

        /**
         * Thread hideInTimeline.
         * @member {boolean} hideInTimeline
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.hideInTimeline = false;

        /**
         * Thread isAlice.
         * @member {model.BoolValue.$Properties|null|undefined} isAlice
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.isAlice = null;

        /**
         * Thread lastRead.
         * @member {model.UInt64Value.$Properties|null|undefined} lastRead
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.lastRead = null;

        /**
         * Thread hasRead.
         * @member {boolean} hasRead
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.hasRead = false;

        /**
         * Thread appreciationCount.
         * @member {number|Long} appreciationCount
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.appreciationCount = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Thread isAppreciated.
         * @member {boolean} isAppreciated
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.isAppreciated = false;

        /**
         * Thread canDelete.
         * @member {boolean} canDelete
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.canDelete = false;

        /**
         * Thread hasPopular.
         * @member {boolean} hasPopular
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.hasPopular = false;

        /**
         * Thread remark.
         * @member {string} remark
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.remark = "";

        /**
         * Thread preview.
         * @member {string} preview
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.preview = "";

        /**
         * Thread disableHate.
         * @member {model.BoolValue.$Properties|null|undefined} disableHate
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.disableHate = null;

        /**
         * Thread hideReason.
         * @member {string} hideReason
         * @memberof model.Thread
         * @instance
         */
        Thread.prototype.hideReason = "";

        /**
         * Creates a new Thread instance using the specified properties.
         * @function create
         * @memberof model.Thread
         * @static
         * @param {model.Thread.$Properties=} [properties] Properties to set
         * @returns {model.Thread} Thread instance
         * @type {{
         *   (properties: model.Thread.$Shape): model.Thread & model.Thread.$Shape;
         *   (properties?: model.Thread.$Properties): model.Thread;
         * }}
         */
        Thread.create = function(properties) {
            return new Thread(properties);
        };

        /**
         * Encodes the specified Thread message. Does not implicitly {@link model.Thread.verify|verify} messages.
         * @function encode
         * @memberof model.Thread
         * @static
         * @param {model.Thread.$Properties} message Thread message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Thread.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                $root.model.Model.encode(message.model, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.title != null && $Object.hasOwnProperty.call(message, "title") && message.title !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.title);
            if (message.categoryId != null && $Object.hasOwnProperty.call(message, "categoryId") && (typeof message.categoryId === "object" ? message.categoryId.low || message.categoryId.high : message.categoryId !== 0))
                writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.categoryId);
            if (message.category != null && $Object.hasOwnProperty.call(message, "category"))
                $root.model.Category.encode(message.category, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
            if (message.tags != null && message.tags.length)
                for (let i = 0; i < message.tags.length; ++i)
                    $root.model.Tag.encode(message.tags[i], writer.uint32(/* id 5, wireType 2 =*/42).fork(), _depth + 1).ldelim();
            if (message.identityCode != null && $Object.hasOwnProperty.call(message, "identityCode") && message.identityCode !== "")
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.identityCode);
            if (message.content != null && $Object.hasOwnProperty.call(message, "content") && message.content !== "")
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.content);
            if (message.viewCount != null && $Object.hasOwnProperty.call(message, "viewCount") && (typeof message.viewCount === "object" ? message.viewCount.low || message.viewCount.high : message.viewCount !== 0))
                writer.uint32(/* id 8, wireType 0 =*/64).uint64(message.viewCount);
            if (message.likeCount != null && $Object.hasOwnProperty.call(message, "likeCount") && (typeof message.likeCount === "object" ? message.likeCount.low || message.likeCount.high : message.likeCount !== 0))
                writer.uint32(/* id 9, wireType 0 =*/72).uint64(message.likeCount);
            if (message.hateCount != null && $Object.hasOwnProperty.call(message, "hateCount") && (typeof message.hateCount === "object" ? message.hateCount.low || message.hateCount.high : message.hateCount !== 0))
                writer.uint32(/* id 10, wireType 0 =*/80).uint64(message.hateCount);
            if (message.replyCount != null && $Object.hasOwnProperty.call(message, "replyCount") && (typeof message.replyCount === "object" ? message.replyCount.low || message.replyCount.high : message.replyCount !== 0))
                writer.uint32(/* id 11, wireType 0 =*/88).uint64(message.replyCount);
            if (message.isTop != null && $Object.hasOwnProperty.call(message, "isTop") && message.isTop !== false)
                writer.uint32(/* id 12, wireType 0 =*/96).bool(message.isTop);
            if (message.isFav != null && $Object.hasOwnProperty.call(message, "isFav") && message.isFav !== false)
                writer.uint32(/* id 13, wireType 0 =*/104).bool(message.isFav);
            if (message.isLike != null && $Object.hasOwnProperty.call(message, "isLike") && message.isLike !== false)
                writer.uint32(/* id 14, wireType 0 =*/112).bool(message.isLike);
            if (message.isHate != null && $Object.hasOwnProperty.call(message, "isHate") && message.isHate !== false)
                writer.uint32(/* id 15, wireType 0 =*/120).bool(message.isHate);
            if (message.status != null && $Object.hasOwnProperty.call(message, "status") && message.status !== 0)
                writer.uint32(/* id 16, wireType 0 =*/128).int32(message.status);
            if (message.lastReplyAt != null && $Object.hasOwnProperty.call(message, "lastReplyAt") && (typeof message.lastReplyAt === "object" ? message.lastReplyAt.low || message.lastReplyAt.high : message.lastReplyAt !== 0))
                writer.uint32(/* id 17, wireType 0 =*/136).int64(message.lastReplyAt);
            if (message.identity != null && $Object.hasOwnProperty.call(message, "identity"))
                $root.model.Identity.encode(message.identity, writer.uint32(/* id 18, wireType 2 =*/146).fork(), _depth + 1).ldelim();
            if (message.isSage != null && $Object.hasOwnProperty.call(message, "isSage") && message.isSage !== false)
                writer.uint32(/* id 19, wireType 0 =*/152).bool(message.isSage);
            if (message.isReadOnly != null && $Object.hasOwnProperty.call(message, "isReadOnly") && message.isReadOnly !== false)
                writer.uint32(/* id 20, wireType 0 =*/160).bool(message.isReadOnly);
            if (message.hideInTimeline != null && $Object.hasOwnProperty.call(message, "hideInTimeline") && message.hideInTimeline !== false)
                writer.uint32(/* id 21, wireType 0 =*/168).bool(message.hideInTimeline);
            if (message.isAlice != null && $Object.hasOwnProperty.call(message, "isAlice"))
                $root.model.BoolValue.encode(message.isAlice, writer.uint32(/* id 22, wireType 2 =*/178).fork(), _depth + 1).ldelim();
            if (message.lastRead != null && $Object.hasOwnProperty.call(message, "lastRead"))
                $root.model.UInt64Value.encode(message.lastRead, writer.uint32(/* id 23, wireType 2 =*/186).fork(), _depth + 1).ldelim();
            if (message.hasRead != null && $Object.hasOwnProperty.call(message, "hasRead") && message.hasRead !== false)
                writer.uint32(/* id 24, wireType 0 =*/192).bool(message.hasRead);
            if (message.appreciationCount != null && $Object.hasOwnProperty.call(message, "appreciationCount") && (typeof message.appreciationCount === "object" ? message.appreciationCount.low || message.appreciationCount.high : message.appreciationCount !== 0))
                writer.uint32(/* id 25, wireType 0 =*/200).uint64(message.appreciationCount);
            if (message.isAppreciated != null && $Object.hasOwnProperty.call(message, "isAppreciated") && message.isAppreciated !== false)
                writer.uint32(/* id 26, wireType 0 =*/208).bool(message.isAppreciated);
            if (message.canDelete != null && $Object.hasOwnProperty.call(message, "canDelete") && message.canDelete !== false)
                writer.uint32(/* id 27, wireType 0 =*/216).bool(message.canDelete);
            if (message.hasPopular != null && $Object.hasOwnProperty.call(message, "hasPopular") && message.hasPopular !== false)
                writer.uint32(/* id 28, wireType 0 =*/224).bool(message.hasPopular);
            if (message.remark != null && $Object.hasOwnProperty.call(message, "remark") && message.remark !== "")
                writer.uint32(/* id 29, wireType 2 =*/234).string(message.remark);
            if (message.preview != null && $Object.hasOwnProperty.call(message, "preview") && message.preview !== "")
                writer.uint32(/* id 30, wireType 2 =*/242).string(message.preview);
            if (message.disableHate != null && $Object.hasOwnProperty.call(message, "disableHate"))
                $root.model.BoolValue.encode(message.disableHate, writer.uint32(/* id 31, wireType 2 =*/250).fork(), _depth + 1).ldelim();
            if (message.hideReason != null && $Object.hasOwnProperty.call(message, "hideReason") && message.hideReason !== "")
                writer.uint32(/* id 32, wireType 2 =*/258).string(message.hideReason);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Thread message, length delimited. Does not implicitly {@link model.Thread.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.Thread
         * @static
         * @param {model.Thread.$Properties} message Thread message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Thread.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a Thread message from the specified reader or buffer.
         * @function decode
         * @memberof model.Thread
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.Thread & model.Thread.$Shape} Thread
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Thread.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.Thread();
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
                        message.model = $root.model.Model.decode(reader, reader.uint32(), $undefined, _depth + 1, message.model);
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.title = value;
                        else
                            delete message.title;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.categoryId = value;
                        else
                            delete message.categoryId;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        message.category = $root.model.Category.decode(reader, reader.uint32(), $undefined, _depth + 1, message.category);
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if (!(message.tags && message.tags.length))
                            message.tags = [];
                        message.tags.push($root.model.Tag.decode(reader, reader.uint32(), $undefined, _depth + 1));
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.identityCode = value;
                        else
                            delete message.identityCode;
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.content = value;
                        else
                            delete message.content;
                        continue;
                    }
                case 8: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.viewCount = value;
                        else
                            delete message.viewCount;
                        continue;
                    }
                case 9: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.likeCount = value;
                        else
                            delete message.likeCount;
                        continue;
                    }
                case 10: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.hateCount = value;
                        else
                            delete message.hateCount;
                        continue;
                    }
                case 11: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.replyCount = value;
                        else
                            delete message.replyCount;
                        continue;
                    }
                case 12: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isTop = value;
                        else
                            delete message.isTop;
                        continue;
                    }
                case 13: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isFav = value;
                        else
                            delete message.isFav;
                        continue;
                    }
                case 14: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isLike = value;
                        else
                            delete message.isLike;
                        continue;
                    }
                case 15: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isHate = value;
                        else
                            delete message.isHate;
                        continue;
                    }
                case 16: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.status = value;
                        else
                            delete message.status;
                        continue;
                    }
                case 17: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.lastReplyAt = value;
                        else
                            delete message.lastReplyAt;
                        continue;
                    }
                case 18: {
                        if (wireType !== 2)
                            break;
                        message.identity = $root.model.Identity.decode(reader, reader.uint32(), $undefined, _depth + 1, message.identity);
                        continue;
                    }
                case 19: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isSage = value;
                        else
                            delete message.isSage;
                        continue;
                    }
                case 20: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isReadOnly = value;
                        else
                            delete message.isReadOnly;
                        continue;
                    }
                case 21: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.hideInTimeline = value;
                        else
                            delete message.hideInTimeline;
                        continue;
                    }
                case 22: {
                        if (wireType !== 2)
                            break;
                        message.isAlice = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.isAlice);
                        continue;
                    }
                case 23: {
                        if (wireType !== 2)
                            break;
                        message.lastRead = $root.model.UInt64Value.decode(reader, reader.uint32(), $undefined, _depth + 1, message.lastRead);
                        continue;
                    }
                case 24: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.hasRead = value;
                        else
                            delete message.hasRead;
                        continue;
                    }
                case 25: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.appreciationCount = value;
                        else
                            delete message.appreciationCount;
                        continue;
                    }
                case 26: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isAppreciated = value;
                        else
                            delete message.isAppreciated;
                        continue;
                    }
                case 27: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.canDelete = value;
                        else
                            delete message.canDelete;
                        continue;
                    }
                case 28: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.hasPopular = value;
                        else
                            delete message.hasPopular;
                        continue;
                    }
                case 29: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.remark = value;
                        else
                            delete message.remark;
                        continue;
                    }
                case 30: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.preview = value;
                        else
                            delete message.preview;
                        continue;
                    }
                case 31: {
                        if (wireType !== 2)
                            break;
                        message.disableHate = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.disableHate);
                        continue;
                    }
                case 32: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.hideReason = value;
                        else
                            delete message.hideReason;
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
         * Decodes a Thread message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.Thread
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.Thread & model.Thread.$Shape} Thread
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Thread.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Thread message.
         * @function verify
         * @memberof model.Thread
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Thread.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.model != null && $Object.hasOwnProperty.call(message, "model")) {
                let error = $root.model.Model.verify(message.model, _depth + 1);
                if (error)
                    return "model." + error;
            }
            if (message.title != null && $Object.hasOwnProperty.call(message, "title"))
                if (!$util.isString(message.title))
                    return "title: string expected";
            if (message.categoryId != null && $Object.hasOwnProperty.call(message, "categoryId"))
                if (!$util.isInteger(message.categoryId) && !(message.categoryId && $util.isInteger(message.categoryId.low) && $util.isInteger(message.categoryId.high)))
                    return "categoryId: integer|Long expected";
            if (message.category != null && $Object.hasOwnProperty.call(message, "category")) {
                let error = $root.model.Category.verify(message.category, _depth + 1);
                if (error)
                    return "category." + error;
            }
            if (message.tags != null && $Object.hasOwnProperty.call(message, "tags")) {
                if (!$Array.isArray(message.tags))
                    return "tags: array expected";
                for (let i = 0; i < message.tags.length; ++i) {
                    let error = $root.model.Tag.verify(message.tags[i], _depth + 1);
                    if (error)
                        return "tags." + error;
                }
            }
            if (message.identityCode != null && $Object.hasOwnProperty.call(message, "identityCode"))
                if (!$util.isString(message.identityCode))
                    return "identityCode: string expected";
            if (message.content != null && $Object.hasOwnProperty.call(message, "content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.viewCount != null && $Object.hasOwnProperty.call(message, "viewCount"))
                if (!$util.isInteger(message.viewCount) && !(message.viewCount && $util.isInteger(message.viewCount.low) && $util.isInteger(message.viewCount.high)))
                    return "viewCount: integer|Long expected";
            if (message.likeCount != null && $Object.hasOwnProperty.call(message, "likeCount"))
                if (!$util.isInteger(message.likeCount) && !(message.likeCount && $util.isInteger(message.likeCount.low) && $util.isInteger(message.likeCount.high)))
                    return "likeCount: integer|Long expected";
            if (message.hateCount != null && $Object.hasOwnProperty.call(message, "hateCount"))
                if (!$util.isInteger(message.hateCount) && !(message.hateCount && $util.isInteger(message.hateCount.low) && $util.isInteger(message.hateCount.high)))
                    return "hateCount: integer|Long expected";
            if (message.replyCount != null && $Object.hasOwnProperty.call(message, "replyCount"))
                if (!$util.isInteger(message.replyCount) && !(message.replyCount && $util.isInteger(message.replyCount.low) && $util.isInteger(message.replyCount.high)))
                    return "replyCount: integer|Long expected";
            if (message.isTop != null && $Object.hasOwnProperty.call(message, "isTop"))
                if (typeof message.isTop !== "boolean")
                    return "isTop: boolean expected";
            if (message.isFav != null && $Object.hasOwnProperty.call(message, "isFav"))
                if (typeof message.isFav !== "boolean")
                    return "isFav: boolean expected";
            if (message.isLike != null && $Object.hasOwnProperty.call(message, "isLike"))
                if (typeof message.isLike !== "boolean")
                    return "isLike: boolean expected";
            if (message.isHate != null && $Object.hasOwnProperty.call(message, "isHate"))
                if (typeof message.isHate !== "boolean")
                    return "isHate: boolean expected";
            if (message.status != null && $Object.hasOwnProperty.call(message, "status"))
                if (typeof message.status !== "number" || (message.status | 0) !== message.status)
                    return "status: enum value expected";
            if (message.lastReplyAt != null && $Object.hasOwnProperty.call(message, "lastReplyAt"))
                if (!$util.isInteger(message.lastReplyAt) && !(message.lastReplyAt && $util.isInteger(message.lastReplyAt.low) && $util.isInteger(message.lastReplyAt.high)))
                    return "lastReplyAt: integer|Long expected";
            if (message.identity != null && $Object.hasOwnProperty.call(message, "identity")) {
                let error = $root.model.Identity.verify(message.identity, _depth + 1);
                if (error)
                    return "identity." + error;
            }
            if (message.isSage != null && $Object.hasOwnProperty.call(message, "isSage"))
                if (typeof message.isSage !== "boolean")
                    return "isSage: boolean expected";
            if (message.isReadOnly != null && $Object.hasOwnProperty.call(message, "isReadOnly"))
                if (typeof message.isReadOnly !== "boolean")
                    return "isReadOnly: boolean expected";
            if (message.hideInTimeline != null && $Object.hasOwnProperty.call(message, "hideInTimeline"))
                if (typeof message.hideInTimeline !== "boolean")
                    return "hideInTimeline: boolean expected";
            if (message.isAlice != null && $Object.hasOwnProperty.call(message, "isAlice")) {
                let error = $root.model.BoolValue.verify(message.isAlice, _depth + 1);
                if (error)
                    return "isAlice." + error;
            }
            if (message.lastRead != null && $Object.hasOwnProperty.call(message, "lastRead")) {
                let error = $root.model.UInt64Value.verify(message.lastRead, _depth + 1);
                if (error)
                    return "lastRead." + error;
            }
            if (message.hasRead != null && $Object.hasOwnProperty.call(message, "hasRead"))
                if (typeof message.hasRead !== "boolean")
                    return "hasRead: boolean expected";
            if (message.appreciationCount != null && $Object.hasOwnProperty.call(message, "appreciationCount"))
                if (!$util.isInteger(message.appreciationCount) && !(message.appreciationCount && $util.isInteger(message.appreciationCount.low) && $util.isInteger(message.appreciationCount.high)))
                    return "appreciationCount: integer|Long expected";
            if (message.isAppreciated != null && $Object.hasOwnProperty.call(message, "isAppreciated"))
                if (typeof message.isAppreciated !== "boolean")
                    return "isAppreciated: boolean expected";
            if (message.canDelete != null && $Object.hasOwnProperty.call(message, "canDelete"))
                if (typeof message.canDelete !== "boolean")
                    return "canDelete: boolean expected";
            if (message.hasPopular != null && $Object.hasOwnProperty.call(message, "hasPopular"))
                if (typeof message.hasPopular !== "boolean")
                    return "hasPopular: boolean expected";
            if (message.remark != null && $Object.hasOwnProperty.call(message, "remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            if (message.preview != null && $Object.hasOwnProperty.call(message, "preview"))
                if (!$util.isString(message.preview))
                    return "preview: string expected";
            if (message.disableHate != null && $Object.hasOwnProperty.call(message, "disableHate")) {
                let error = $root.model.BoolValue.verify(message.disableHate, _depth + 1);
                if (error)
                    return "disableHate." + error;
            }
            if (message.hideReason != null && $Object.hasOwnProperty.call(message, "hideReason"))
                if (!$util.isString(message.hideReason))
                    return "hideReason: string expected";
            return null;
        };

        /**
         * Creates a Thread message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.Thread
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.Thread} Thread
         */
        Thread.fromObject = function (object, _depth) {
            if (object instanceof $root.model.Thread)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.Thread: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.Thread();
            if (object.model != null) {
                if (!$util.isObject(object.model))
                    throw $TypeError(".model.Thread.model: object expected");
                message.model = $root.model.Model.fromObject(object.model, _depth + 1);
            }
            if (object.title != null)
                if (typeof object.title !== "string" || object.title.length)
                    message.title = $String(object.title);
            if (object.categoryId != null)
                if (typeof object.categoryId === "object" ? object.categoryId.low || object.categoryId.high : $Number(object.categoryId) !== 0)
                    if ($util.Long)
                        message.categoryId = $util.Long.fromValue(object.categoryId, true);
                    else if (typeof object.categoryId === "string")
                        message.categoryId = $parseInt(object.categoryId, 10);
                    else if (typeof object.categoryId === "number")
                        message.categoryId = object.categoryId;
                    else if (typeof object.categoryId === "object")
                        message.categoryId = new $util.LongBits(object.categoryId.low >>> 0, object.categoryId.high >>> 0).toNumber(true);
            if (object.category != null) {
                if (!$util.isObject(object.category))
                    throw $TypeError(".model.Thread.category: object expected");
                message.category = $root.model.Category.fromObject(object.category, _depth + 1);
            }
            if (object.tags) {
                if (!$Array.isArray(object.tags))
                    throw $TypeError(".model.Thread.tags: array expected");
                message.tags = $Array(object.tags.length);
                for (let i = 0; i < object.tags.length; ++i) {
                    if (!$util.isObject(object.tags[i]))
                        throw $TypeError(".model.Thread.tags: object expected");
                    message.tags[i] = $root.model.Tag.fromObject(object.tags[i], _depth + 1);
                }
            }
            if (object.identityCode != null)
                if (typeof object.identityCode !== "string" || object.identityCode.length)
                    message.identityCode = $String(object.identityCode);
            if (object.content != null)
                if (typeof object.content !== "string" || object.content.length)
                    message.content = $String(object.content);
            if (object.viewCount != null)
                if (typeof object.viewCount === "object" ? object.viewCount.low || object.viewCount.high : $Number(object.viewCount) !== 0)
                    if ($util.Long)
                        message.viewCount = $util.Long.fromValue(object.viewCount, true);
                    else if (typeof object.viewCount === "string")
                        message.viewCount = $parseInt(object.viewCount, 10);
                    else if (typeof object.viewCount === "number")
                        message.viewCount = object.viewCount;
                    else if (typeof object.viewCount === "object")
                        message.viewCount = new $util.LongBits(object.viewCount.low >>> 0, object.viewCount.high >>> 0).toNumber(true);
            if (object.likeCount != null)
                if (typeof object.likeCount === "object" ? object.likeCount.low || object.likeCount.high : $Number(object.likeCount) !== 0)
                    if ($util.Long)
                        message.likeCount = $util.Long.fromValue(object.likeCount, true);
                    else if (typeof object.likeCount === "string")
                        message.likeCount = $parseInt(object.likeCount, 10);
                    else if (typeof object.likeCount === "number")
                        message.likeCount = object.likeCount;
                    else if (typeof object.likeCount === "object")
                        message.likeCount = new $util.LongBits(object.likeCount.low >>> 0, object.likeCount.high >>> 0).toNumber(true);
            if (object.hateCount != null)
                if (typeof object.hateCount === "object" ? object.hateCount.low || object.hateCount.high : $Number(object.hateCount) !== 0)
                    if ($util.Long)
                        message.hateCount = $util.Long.fromValue(object.hateCount, true);
                    else if (typeof object.hateCount === "string")
                        message.hateCount = $parseInt(object.hateCount, 10);
                    else if (typeof object.hateCount === "number")
                        message.hateCount = object.hateCount;
                    else if (typeof object.hateCount === "object")
                        message.hateCount = new $util.LongBits(object.hateCount.low >>> 0, object.hateCount.high >>> 0).toNumber(true);
            if (object.replyCount != null)
                if (typeof object.replyCount === "object" ? object.replyCount.low || object.replyCount.high : $Number(object.replyCount) !== 0)
                    if ($util.Long)
                        message.replyCount = $util.Long.fromValue(object.replyCount, true);
                    else if (typeof object.replyCount === "string")
                        message.replyCount = $parseInt(object.replyCount, 10);
                    else if (typeof object.replyCount === "number")
                        message.replyCount = object.replyCount;
                    else if (typeof object.replyCount === "object")
                        message.replyCount = new $util.LongBits(object.replyCount.low >>> 0, object.replyCount.high >>> 0).toNumber(true);
            if (object.isTop != null)
                if (object.isTop)
                    message.isTop = $Boolean(object.isTop);
            if (object.isFav != null)
                if (object.isFav)
                    message.isFav = $Boolean(object.isFav);
            if (object.isLike != null)
                if (object.isLike)
                    message.isLike = $Boolean(object.isLike);
            if (object.isHate != null)
                if (object.isHate)
                    message.isHate = $Boolean(object.isHate);
            if (object.status !== 0 && (typeof object.status !== "string" || $root.model.ThreadStatus[object.status] !== 0))
                switch (object.status) {
                case "THREADSTATUSNORMAL":
                case 0:
                    message.status = 0;
                    break;
                case "THREADSTATUSHIDE":
                case 1:
                    message.status = 1;
                    break;
                case "THREADSTATUSCOLLAPSED":
                case 2:
                    message.status = 2;
                    break;
                default:
                    if (typeof object.status === "number" && (object.status | 0) === object.status)
                        message.status = object.status;
                }
            if (object.lastReplyAt != null)
                if (typeof object.lastReplyAt === "object" ? object.lastReplyAt.low || object.lastReplyAt.high : $Number(object.lastReplyAt) !== 0)
                    if ($util.Long)
                        message.lastReplyAt = $util.Long.fromValue(object.lastReplyAt, false);
                    else if (typeof object.lastReplyAt === "string")
                        message.lastReplyAt = $parseInt(object.lastReplyAt, 10);
                    else if (typeof object.lastReplyAt === "number")
                        message.lastReplyAt = object.lastReplyAt;
                    else if (typeof object.lastReplyAt === "object")
                        message.lastReplyAt = new $util.LongBits(object.lastReplyAt.low >>> 0, object.lastReplyAt.high >>> 0).toNumber();
            if (object.identity != null) {
                if (!$util.isObject(object.identity))
                    throw $TypeError(".model.Thread.identity: object expected");
                message.identity = $root.model.Identity.fromObject(object.identity, _depth + 1);
            }
            if (object.isSage != null)
                if (object.isSage)
                    message.isSage = $Boolean(object.isSage);
            if (object.isReadOnly != null)
                if (object.isReadOnly)
                    message.isReadOnly = $Boolean(object.isReadOnly);
            if (object.hideInTimeline != null)
                if (object.hideInTimeline)
                    message.hideInTimeline = $Boolean(object.hideInTimeline);
            if (object.isAlice != null) {
                if (!$util.isObject(object.isAlice))
                    throw $TypeError(".model.Thread.isAlice: object expected");
                message.isAlice = $root.model.BoolValue.fromObject(object.isAlice, _depth + 1);
            }
            if (object.lastRead != null) {
                if (!$util.isObject(object.lastRead))
                    throw $TypeError(".model.Thread.lastRead: object expected");
                message.lastRead = $root.model.UInt64Value.fromObject(object.lastRead, _depth + 1);
            }
            if (object.hasRead != null)
                if (object.hasRead)
                    message.hasRead = $Boolean(object.hasRead);
            if (object.appreciationCount != null)
                if (typeof object.appreciationCount === "object" ? object.appreciationCount.low || object.appreciationCount.high : $Number(object.appreciationCount) !== 0)
                    if ($util.Long)
                        message.appreciationCount = $util.Long.fromValue(object.appreciationCount, true);
                    else if (typeof object.appreciationCount === "string")
                        message.appreciationCount = $parseInt(object.appreciationCount, 10);
                    else if (typeof object.appreciationCount === "number")
                        message.appreciationCount = object.appreciationCount;
                    else if (typeof object.appreciationCount === "object")
                        message.appreciationCount = new $util.LongBits(object.appreciationCount.low >>> 0, object.appreciationCount.high >>> 0).toNumber(true);
            if (object.isAppreciated != null)
                if (object.isAppreciated)
                    message.isAppreciated = $Boolean(object.isAppreciated);
            if (object.canDelete != null)
                if (object.canDelete)
                    message.canDelete = $Boolean(object.canDelete);
            if (object.hasPopular != null)
                if (object.hasPopular)
                    message.hasPopular = $Boolean(object.hasPopular);
            if (object.remark != null)
                if (typeof object.remark !== "string" || object.remark.length)
                    message.remark = $String(object.remark);
            if (object.preview != null)
                if (typeof object.preview !== "string" || object.preview.length)
                    message.preview = $String(object.preview);
            if (object.disableHate != null) {
                if (!$util.isObject(object.disableHate))
                    throw $TypeError(".model.Thread.disableHate: object expected");
                message.disableHate = $root.model.BoolValue.fromObject(object.disableHate, _depth + 1);
            }
            if (object.hideReason != null)
                if (typeof object.hideReason !== "string" || object.hideReason.length)
                    message.hideReason = $String(object.hideReason);
            return message;
        };

        /**
         * Creates a plain object from a Thread message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.Thread
         * @static
         * @param {model.Thread} message Thread
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Thread.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.tags = [];
            if (options.defaults) {
                object.model = null;
                object.title = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.categoryId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.categoryId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.category = null;
                object.identityCode = "";
                object.content = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.viewCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.viewCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.likeCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.likeCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.hateCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.hateCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.replyCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.replyCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.isTop = false;
                object.isFav = false;
                object.isLike = false;
                object.isHate = false;
                object.status = options.enums === $String ? "THREADSTATUSNORMAL" : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.lastReplyAt = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.lastReplyAt = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.identity = null;
                object.isSage = false;
                object.isReadOnly = false;
                object.hideInTimeline = false;
                object.isAlice = null;
                object.lastRead = null;
                object.hasRead = false;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.appreciationCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.appreciationCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.isAppreciated = false;
                object.canDelete = false;
                object.hasPopular = false;
                object.remark = "";
                object.preview = "";
                object.disableHate = null;
                object.hideReason = "";
            }
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                object.model = $root.model.Model.toObject(message.model, options, _depth + 1);
            if (message.title != null && $Object.hasOwnProperty.call(message, "title"))
                object.title = message.title;
            if (message.categoryId != null && $Object.hasOwnProperty.call(message, "categoryId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.categoryId = typeof message.categoryId === "number" ? $BigInt(message.categoryId) : $util.Long.fromBits(message.categoryId.low >>> 0, message.categoryId.high >>> 0, true).toBigInt();
                else if (typeof message.categoryId === "number")
                    object.categoryId = options.longs === $String ? $String(message.categoryId) : message.categoryId;
                else
                    object.categoryId = options.longs === $String ? $util.Long.prototype.toString.call(message.categoryId) : options.longs === $Number ? new $util.LongBits(message.categoryId.low >>> 0, message.categoryId.high >>> 0).toNumber(true) : message.categoryId;
            if (message.category != null && $Object.hasOwnProperty.call(message, "category"))
                object.category = $root.model.Category.toObject(message.category, options, _depth + 1);
            if (message.tags && message.tags.length) {
                object.tags = $Array(message.tags.length);
                for (let j = 0; j < message.tags.length; ++j)
                    object.tags[j] = $root.model.Tag.toObject(message.tags[j], options, _depth + 1);
            }
            if (message.identityCode != null && $Object.hasOwnProperty.call(message, "identityCode"))
                object.identityCode = message.identityCode;
            if (message.content != null && $Object.hasOwnProperty.call(message, "content"))
                object.content = message.content;
            if (message.viewCount != null && $Object.hasOwnProperty.call(message, "viewCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.viewCount = typeof message.viewCount === "number" ? $BigInt(message.viewCount) : $util.Long.fromBits(message.viewCount.low >>> 0, message.viewCount.high >>> 0, true).toBigInt();
                else if (typeof message.viewCount === "number")
                    object.viewCount = options.longs === $String ? $String(message.viewCount) : message.viewCount;
                else
                    object.viewCount = options.longs === $String ? $util.Long.prototype.toString.call(message.viewCount) : options.longs === $Number ? new $util.LongBits(message.viewCount.low >>> 0, message.viewCount.high >>> 0).toNumber(true) : message.viewCount;
            if (message.likeCount != null && $Object.hasOwnProperty.call(message, "likeCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.likeCount = typeof message.likeCount === "number" ? $BigInt(message.likeCount) : $util.Long.fromBits(message.likeCount.low >>> 0, message.likeCount.high >>> 0, true).toBigInt();
                else if (typeof message.likeCount === "number")
                    object.likeCount = options.longs === $String ? $String(message.likeCount) : message.likeCount;
                else
                    object.likeCount = options.longs === $String ? $util.Long.prototype.toString.call(message.likeCount) : options.longs === $Number ? new $util.LongBits(message.likeCount.low >>> 0, message.likeCount.high >>> 0).toNumber(true) : message.likeCount;
            if (message.hateCount != null && $Object.hasOwnProperty.call(message, "hateCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.hateCount = typeof message.hateCount === "number" ? $BigInt(message.hateCount) : $util.Long.fromBits(message.hateCount.low >>> 0, message.hateCount.high >>> 0, true).toBigInt();
                else if (typeof message.hateCount === "number")
                    object.hateCount = options.longs === $String ? $String(message.hateCount) : message.hateCount;
                else
                    object.hateCount = options.longs === $String ? $util.Long.prototype.toString.call(message.hateCount) : options.longs === $Number ? new $util.LongBits(message.hateCount.low >>> 0, message.hateCount.high >>> 0).toNumber(true) : message.hateCount;
            if (message.replyCount != null && $Object.hasOwnProperty.call(message, "replyCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.replyCount = typeof message.replyCount === "number" ? $BigInt(message.replyCount) : $util.Long.fromBits(message.replyCount.low >>> 0, message.replyCount.high >>> 0, true).toBigInt();
                else if (typeof message.replyCount === "number")
                    object.replyCount = options.longs === $String ? $String(message.replyCount) : message.replyCount;
                else
                    object.replyCount = options.longs === $String ? $util.Long.prototype.toString.call(message.replyCount) : options.longs === $Number ? new $util.LongBits(message.replyCount.low >>> 0, message.replyCount.high >>> 0).toNumber(true) : message.replyCount;
            if (message.isTop != null && $Object.hasOwnProperty.call(message, "isTop"))
                object.isTop = message.isTop;
            if (message.isFav != null && $Object.hasOwnProperty.call(message, "isFav"))
                object.isFav = message.isFav;
            if (message.isLike != null && $Object.hasOwnProperty.call(message, "isLike"))
                object.isLike = message.isLike;
            if (message.isHate != null && $Object.hasOwnProperty.call(message, "isHate"))
                object.isHate = message.isHate;
            if (message.status != null && $Object.hasOwnProperty.call(message, "status"))
                object.status = options.enums === $String ? $root.model.ThreadStatus[message.status] === $undefined ? message.status : $root.model.ThreadStatus[message.status] : message.status;
            if (message.lastReplyAt != null && $Object.hasOwnProperty.call(message, "lastReplyAt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.lastReplyAt = typeof message.lastReplyAt === "number" ? $BigInt(message.lastReplyAt) : $util.Long.fromBits(message.lastReplyAt.low >>> 0, message.lastReplyAt.high >>> 0, false).toBigInt();
                else if (typeof message.lastReplyAt === "number")
                    object.lastReplyAt = options.longs === $String ? $String(message.lastReplyAt) : message.lastReplyAt;
                else
                    object.lastReplyAt = options.longs === $String ? $util.Long.prototype.toString.call(message.lastReplyAt) : options.longs === $Number ? new $util.LongBits(message.lastReplyAt.low >>> 0, message.lastReplyAt.high >>> 0).toNumber() : message.lastReplyAt;
            if (message.identity != null && $Object.hasOwnProperty.call(message, "identity"))
                object.identity = $root.model.Identity.toObject(message.identity, options, _depth + 1);
            if (message.isSage != null && $Object.hasOwnProperty.call(message, "isSage"))
                object.isSage = message.isSage;
            if (message.isReadOnly != null && $Object.hasOwnProperty.call(message, "isReadOnly"))
                object.isReadOnly = message.isReadOnly;
            if (message.hideInTimeline != null && $Object.hasOwnProperty.call(message, "hideInTimeline"))
                object.hideInTimeline = message.hideInTimeline;
            if (message.isAlice != null && $Object.hasOwnProperty.call(message, "isAlice"))
                object.isAlice = $root.model.BoolValue.toObject(message.isAlice, options, _depth + 1);
            if (message.lastRead != null && $Object.hasOwnProperty.call(message, "lastRead"))
                object.lastRead = $root.model.UInt64Value.toObject(message.lastRead, options, _depth + 1);
            if (message.hasRead != null && $Object.hasOwnProperty.call(message, "hasRead"))
                object.hasRead = message.hasRead;
            if (message.appreciationCount != null && $Object.hasOwnProperty.call(message, "appreciationCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.appreciationCount = typeof message.appreciationCount === "number" ? $BigInt(message.appreciationCount) : $util.Long.fromBits(message.appreciationCount.low >>> 0, message.appreciationCount.high >>> 0, true).toBigInt();
                else if (typeof message.appreciationCount === "number")
                    object.appreciationCount = options.longs === $String ? $String(message.appreciationCount) : message.appreciationCount;
                else
                    object.appreciationCount = options.longs === $String ? $util.Long.prototype.toString.call(message.appreciationCount) : options.longs === $Number ? new $util.LongBits(message.appreciationCount.low >>> 0, message.appreciationCount.high >>> 0).toNumber(true) : message.appreciationCount;
            if (message.isAppreciated != null && $Object.hasOwnProperty.call(message, "isAppreciated"))
                object.isAppreciated = message.isAppreciated;
            if (message.canDelete != null && $Object.hasOwnProperty.call(message, "canDelete"))
                object.canDelete = message.canDelete;
            if (message.hasPopular != null && $Object.hasOwnProperty.call(message, "hasPopular"))
                object.hasPopular = message.hasPopular;
            if (message.remark != null && $Object.hasOwnProperty.call(message, "remark"))
                object.remark = message.remark;
            if (message.preview != null && $Object.hasOwnProperty.call(message, "preview"))
                object.preview = message.preview;
            if (message.disableHate != null && $Object.hasOwnProperty.call(message, "disableHate"))
                object.disableHate = $root.model.BoolValue.toObject(message.disableHate, options, _depth + 1);
            if (message.hideReason != null && $Object.hasOwnProperty.call(message, "hideReason"))
                object.hideReason = message.hideReason;
            return object;
        };

        /**
         * Converts this Thread to JSON.
         * @function toJSON
         * @memberof model.Thread
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Thread.prototype.toJSON = function() {
            return Thread.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Thread
         * @function getTypeUrl
         * @memberof model.Thread
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Thread.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.Thread";
        };

        return Thread;
    })();

    model.Post = (function() {

        /**
         * Properties of a Post.
         * @typedef {Object} model.Post.$Properties
         * @property {model.Model.$Properties|null} [model] Post model
         * @property {number|Long|null} [threadId] Post threadId
         * @property {number|Long|null} [floor] Post floor
         * @property {string|null} [identityCode] Post identityCode
         * @property {string|null} [content] Post content
         * @property {number|Long|null} [likeCount] Post likeCount
         * @property {number|Long|null} [hateCount] Post hateCount
         * @property {model.PostStatus|null} [status] Post status
         * @property {model.UInt64Value.$Properties|null} [replyToPostId] Post replyToPostId
         * @property {model.StringValue.$Properties|null} [replyToIdentityCode] Post replyToIdentityCode
         * @property {model.UInt64Value.$Properties|null} [replyToFloor] Post replyToFloor
         * @property {boolean|null} [isLike] Post isLike
         * @property {boolean|null} [isHate] Post isHate
         * @property {model.Identity.$Properties|null} [identity] Post identity
         * @property {model.Post.$Properties|null} [replyToPost] Post replyToPost
         * @property {model.Thread.$Properties|null} [thread] Post thread
         * @property {model.BoolValue.$Properties|null} [hideIdentity] Post hideIdentity
         * @property {model.UInt64Value.$Properties|null} [userThreadIdentityId] Post userThreadIdentityId
         * @property {model.UserThreadIdentity.$Properties|null} [userThreadIdentity] Post userThreadIdentity
         * @property {number|Long|null} [appreciationCount] Post appreciationCount
         * @property {boolean|null} [isAppreciated] Post isAppreciated
         * @property {boolean|null} [canDelete] Post canDelete
         * @property {string|null} [remark] Post remark
         * @property {string|null} [hideReason] Post hideReason
         * @property {string|null} [preview] Post preview
         * @property {model.BoolValue.$Properties|null} [disableHate] Post disableHate
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a Post.
         * @memberof model
         * @interface IPost
         * @augments model.Post.$Properties
         * @deprecated Use model.Post.$Properties instead.
         */

        /**
         * Shape of a Post.
         * @typedef {model.Post.$Properties} model.Post.$Shape
         */

        /**
         * Constructs a new Post.
         * @memberof model
         * @classdesc Represents a Post.
         * @constructor
         * @param {model.Post.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Post = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Post model.
         * @member {model.Model.$Properties|null|undefined} model
         * @memberof model.Post
         * @instance
         */
        Post.prototype.model = null;

        /**
         * Post threadId.
         * @member {number|Long} threadId
         * @memberof model.Post
         * @instance
         */
        Post.prototype.threadId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Post floor.
         * @member {number|Long} floor
         * @memberof model.Post
         * @instance
         */
        Post.prototype.floor = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Post identityCode.
         * @member {string} identityCode
         * @memberof model.Post
         * @instance
         */
        Post.prototype.identityCode = "";

        /**
         * Post content.
         * @member {string} content
         * @memberof model.Post
         * @instance
         */
        Post.prototype.content = "";

        /**
         * Post likeCount.
         * @member {number|Long} likeCount
         * @memberof model.Post
         * @instance
         */
        Post.prototype.likeCount = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Post hateCount.
         * @member {number|Long} hateCount
         * @memberof model.Post
         * @instance
         */
        Post.prototype.hateCount = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Post status.
         * @member {model.PostStatus} status
         * @memberof model.Post
         * @instance
         */
        Post.prototype.status = 0;

        /**
         * Post replyToPostId.
         * @member {model.UInt64Value.$Properties|null|undefined} replyToPostId
         * @memberof model.Post
         * @instance
         */
        Post.prototype.replyToPostId = null;

        /**
         * Post replyToIdentityCode.
         * @member {model.StringValue.$Properties|null|undefined} replyToIdentityCode
         * @memberof model.Post
         * @instance
         */
        Post.prototype.replyToIdentityCode = null;

        /**
         * Post replyToFloor.
         * @member {model.UInt64Value.$Properties|null|undefined} replyToFloor
         * @memberof model.Post
         * @instance
         */
        Post.prototype.replyToFloor = null;

        /**
         * Post isLike.
         * @member {boolean} isLike
         * @memberof model.Post
         * @instance
         */
        Post.prototype.isLike = false;

        /**
         * Post isHate.
         * @member {boolean} isHate
         * @memberof model.Post
         * @instance
         */
        Post.prototype.isHate = false;

        /**
         * Post identity.
         * @member {model.Identity.$Properties|null|undefined} identity
         * @memberof model.Post
         * @instance
         */
        Post.prototype.identity = null;

        /**
         * Post replyToPost.
         * @member {model.Post.$Properties|null|undefined} replyToPost
         * @memberof model.Post
         * @instance
         */
        Post.prototype.replyToPost = null;

        /**
         * Post thread.
         * @member {model.Thread.$Properties|null|undefined} thread
         * @memberof model.Post
         * @instance
         */
        Post.prototype.thread = null;

        /**
         * Post hideIdentity.
         * @member {model.BoolValue.$Properties|null|undefined} hideIdentity
         * @memberof model.Post
         * @instance
         */
        Post.prototype.hideIdentity = null;

        /**
         * Post userThreadIdentityId.
         * @member {model.UInt64Value.$Properties|null|undefined} userThreadIdentityId
         * @memberof model.Post
         * @instance
         */
        Post.prototype.userThreadIdentityId = null;

        /**
         * Post userThreadIdentity.
         * @member {model.UserThreadIdentity.$Properties|null|undefined} userThreadIdentity
         * @memberof model.Post
         * @instance
         */
        Post.prototype.userThreadIdentity = null;

        /**
         * Post appreciationCount.
         * @member {number|Long} appreciationCount
         * @memberof model.Post
         * @instance
         */
        Post.prototype.appreciationCount = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Post isAppreciated.
         * @member {boolean} isAppreciated
         * @memberof model.Post
         * @instance
         */
        Post.prototype.isAppreciated = false;

        /**
         * Post canDelete.
         * @member {boolean} canDelete
         * @memberof model.Post
         * @instance
         */
        Post.prototype.canDelete = false;

        /**
         * Post remark.
         * @member {string} remark
         * @memberof model.Post
         * @instance
         */
        Post.prototype.remark = "";

        /**
         * Post hideReason.
         * @member {string} hideReason
         * @memberof model.Post
         * @instance
         */
        Post.prototype.hideReason = "";

        /**
         * Post preview.
         * @member {string} preview
         * @memberof model.Post
         * @instance
         */
        Post.prototype.preview = "";

        /**
         * Post disableHate.
         * @member {model.BoolValue.$Properties|null|undefined} disableHate
         * @memberof model.Post
         * @instance
         */
        Post.prototype.disableHate = null;

        /**
         * Creates a new Post instance using the specified properties.
         * @function create
         * @memberof model.Post
         * @static
         * @param {model.Post.$Properties=} [properties] Properties to set
         * @returns {model.Post} Post instance
         * @type {{
         *   (properties: model.Post.$Shape): model.Post & model.Post.$Shape;
         *   (properties?: model.Post.$Properties): model.Post;
         * }}
         */
        Post.create = function(properties) {
            return new Post(properties);
        };

        /**
         * Encodes the specified Post message. Does not implicitly {@link model.Post.verify|verify} messages.
         * @function encode
         * @memberof model.Post
         * @static
         * @param {model.Post.$Properties} message Post message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Post.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                $root.model.Model.encode(message.model, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.threadId != null && $Object.hasOwnProperty.call(message, "threadId") && (typeof message.threadId === "object" ? message.threadId.low || message.threadId.high : message.threadId !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.threadId);
            if (message.floor != null && $Object.hasOwnProperty.call(message, "floor") && (typeof message.floor === "object" ? message.floor.low || message.floor.high : message.floor !== 0))
                writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.floor);
            if (message.identityCode != null && $Object.hasOwnProperty.call(message, "identityCode") && message.identityCode !== "")
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.identityCode);
            if (message.content != null && $Object.hasOwnProperty.call(message, "content") && message.content !== "")
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.content);
            if (message.likeCount != null && $Object.hasOwnProperty.call(message, "likeCount") && (typeof message.likeCount === "object" ? message.likeCount.low || message.likeCount.high : message.likeCount !== 0))
                writer.uint32(/* id 6, wireType 0 =*/48).uint64(message.likeCount);
            if (message.hateCount != null && $Object.hasOwnProperty.call(message, "hateCount") && (typeof message.hateCount === "object" ? message.hateCount.low || message.hateCount.high : message.hateCount !== 0))
                writer.uint32(/* id 7, wireType 0 =*/56).uint64(message.hateCount);
            if (message.status != null && $Object.hasOwnProperty.call(message, "status") && message.status !== 0)
                writer.uint32(/* id 8, wireType 0 =*/64).int32(message.status);
            if (message.replyToPostId != null && $Object.hasOwnProperty.call(message, "replyToPostId"))
                $root.model.UInt64Value.encode(message.replyToPostId, writer.uint32(/* id 9, wireType 2 =*/74).fork(), _depth + 1).ldelim();
            if (message.replyToIdentityCode != null && $Object.hasOwnProperty.call(message, "replyToIdentityCode"))
                $root.model.StringValue.encode(message.replyToIdentityCode, writer.uint32(/* id 10, wireType 2 =*/82).fork(), _depth + 1).ldelim();
            if (message.replyToFloor != null && $Object.hasOwnProperty.call(message, "replyToFloor"))
                $root.model.UInt64Value.encode(message.replyToFloor, writer.uint32(/* id 11, wireType 2 =*/90).fork(), _depth + 1).ldelim();
            if (message.isLike != null && $Object.hasOwnProperty.call(message, "isLike") && message.isLike !== false)
                writer.uint32(/* id 12, wireType 0 =*/96).bool(message.isLike);
            if (message.isHate != null && $Object.hasOwnProperty.call(message, "isHate") && message.isHate !== false)
                writer.uint32(/* id 13, wireType 0 =*/104).bool(message.isHate);
            if (message.identity != null && $Object.hasOwnProperty.call(message, "identity"))
                $root.model.Identity.encode(message.identity, writer.uint32(/* id 14, wireType 2 =*/114).fork(), _depth + 1).ldelim();
            if (message.replyToPost != null && $Object.hasOwnProperty.call(message, "replyToPost"))
                $root.model.Post.encode(message.replyToPost, writer.uint32(/* id 15, wireType 2 =*/122).fork(), _depth + 1).ldelim();
            if (message.thread != null && $Object.hasOwnProperty.call(message, "thread"))
                $root.model.Thread.encode(message.thread, writer.uint32(/* id 16, wireType 2 =*/130).fork(), _depth + 1).ldelim();
            if (message.hideIdentity != null && $Object.hasOwnProperty.call(message, "hideIdentity"))
                $root.model.BoolValue.encode(message.hideIdentity, writer.uint32(/* id 17, wireType 2 =*/138).fork(), _depth + 1).ldelim();
            if (message.userThreadIdentityId != null && $Object.hasOwnProperty.call(message, "userThreadIdentityId"))
                $root.model.UInt64Value.encode(message.userThreadIdentityId, writer.uint32(/* id 18, wireType 2 =*/146).fork(), _depth + 1).ldelim();
            if (message.userThreadIdentity != null && $Object.hasOwnProperty.call(message, "userThreadIdentity"))
                $root.model.UserThreadIdentity.encode(message.userThreadIdentity, writer.uint32(/* id 19, wireType 2 =*/154).fork(), _depth + 1).ldelim();
            if (message.appreciationCount != null && $Object.hasOwnProperty.call(message, "appreciationCount") && (typeof message.appreciationCount === "object" ? message.appreciationCount.low || message.appreciationCount.high : message.appreciationCount !== 0))
                writer.uint32(/* id 20, wireType 0 =*/160).uint64(message.appreciationCount);
            if (message.isAppreciated != null && $Object.hasOwnProperty.call(message, "isAppreciated") && message.isAppreciated !== false)
                writer.uint32(/* id 21, wireType 0 =*/168).bool(message.isAppreciated);
            if (message.canDelete != null && $Object.hasOwnProperty.call(message, "canDelete") && message.canDelete !== false)
                writer.uint32(/* id 22, wireType 0 =*/176).bool(message.canDelete);
            if (message.remark != null && $Object.hasOwnProperty.call(message, "remark") && message.remark !== "")
                writer.uint32(/* id 23, wireType 2 =*/186).string(message.remark);
            if (message.hideReason != null && $Object.hasOwnProperty.call(message, "hideReason") && message.hideReason !== "")
                writer.uint32(/* id 24, wireType 2 =*/194).string(message.hideReason);
            if (message.preview != null && $Object.hasOwnProperty.call(message, "preview") && message.preview !== "")
                writer.uint32(/* id 25, wireType 2 =*/202).string(message.preview);
            if (message.disableHate != null && $Object.hasOwnProperty.call(message, "disableHate"))
                $root.model.BoolValue.encode(message.disableHate, writer.uint32(/* id 26, wireType 2 =*/210).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Post message, length delimited. Does not implicitly {@link model.Post.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.Post
         * @static
         * @param {model.Post.$Properties} message Post message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Post.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a Post message from the specified reader or buffer.
         * @function decode
         * @memberof model.Post
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.Post & model.Post.$Shape} Post
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Post.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.Post();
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
                        message.model = $root.model.Model.decode(reader, reader.uint32(), $undefined, _depth + 1, message.model);
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.threadId = value;
                        else
                            delete message.threadId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.floor = value;
                        else
                            delete message.floor;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.identityCode = value;
                        else
                            delete message.identityCode;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.content = value;
                        else
                            delete message.content;
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.likeCount = value;
                        else
                            delete message.likeCount;
                        continue;
                    }
                case 7: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.hateCount = value;
                        else
                            delete message.hateCount;
                        continue;
                    }
                case 8: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.status = value;
                        else
                            delete message.status;
                        continue;
                    }
                case 9: {
                        if (wireType !== 2)
                            break;
                        message.replyToPostId = $root.model.UInt64Value.decode(reader, reader.uint32(), $undefined, _depth + 1, message.replyToPostId);
                        continue;
                    }
                case 10: {
                        if (wireType !== 2)
                            break;
                        message.replyToIdentityCode = $root.model.StringValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.replyToIdentityCode);
                        continue;
                    }
                case 11: {
                        if (wireType !== 2)
                            break;
                        message.replyToFloor = $root.model.UInt64Value.decode(reader, reader.uint32(), $undefined, _depth + 1, message.replyToFloor);
                        continue;
                    }
                case 12: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isLike = value;
                        else
                            delete message.isLike;
                        continue;
                    }
                case 13: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isHate = value;
                        else
                            delete message.isHate;
                        continue;
                    }
                case 14: {
                        if (wireType !== 2)
                            break;
                        message.identity = $root.model.Identity.decode(reader, reader.uint32(), $undefined, _depth + 1, message.identity);
                        continue;
                    }
                case 15: {
                        if (wireType !== 2)
                            break;
                        message.replyToPost = $root.model.Post.decode(reader, reader.uint32(), $undefined, _depth + 1, message.replyToPost);
                        continue;
                    }
                case 16: {
                        if (wireType !== 2)
                            break;
                        message.thread = $root.model.Thread.decode(reader, reader.uint32(), $undefined, _depth + 1, message.thread);
                        continue;
                    }
                case 17: {
                        if (wireType !== 2)
                            break;
                        message.hideIdentity = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.hideIdentity);
                        continue;
                    }
                case 18: {
                        if (wireType !== 2)
                            break;
                        message.userThreadIdentityId = $root.model.UInt64Value.decode(reader, reader.uint32(), $undefined, _depth + 1, message.userThreadIdentityId);
                        continue;
                    }
                case 19: {
                        if (wireType !== 2)
                            break;
                        message.userThreadIdentity = $root.model.UserThreadIdentity.decode(reader, reader.uint32(), $undefined, _depth + 1, message.userThreadIdentity);
                        continue;
                    }
                case 20: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.appreciationCount = value;
                        else
                            delete message.appreciationCount;
                        continue;
                    }
                case 21: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isAppreciated = value;
                        else
                            delete message.isAppreciated;
                        continue;
                    }
                case 22: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.canDelete = value;
                        else
                            delete message.canDelete;
                        continue;
                    }
                case 23: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.remark = value;
                        else
                            delete message.remark;
                        continue;
                    }
                case 24: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.hideReason = value;
                        else
                            delete message.hideReason;
                        continue;
                    }
                case 25: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.preview = value;
                        else
                            delete message.preview;
                        continue;
                    }
                case 26: {
                        if (wireType !== 2)
                            break;
                        message.disableHate = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.disableHate);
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
         * Decodes a Post message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.Post
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.Post & model.Post.$Shape} Post
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Post.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Post message.
         * @function verify
         * @memberof model.Post
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Post.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.model != null && $Object.hasOwnProperty.call(message, "model")) {
                let error = $root.model.Model.verify(message.model, _depth + 1);
                if (error)
                    return "model." + error;
            }
            if (message.threadId != null && $Object.hasOwnProperty.call(message, "threadId"))
                if (!$util.isInteger(message.threadId) && !(message.threadId && $util.isInteger(message.threadId.low) && $util.isInteger(message.threadId.high)))
                    return "threadId: integer|Long expected";
            if (message.floor != null && $Object.hasOwnProperty.call(message, "floor"))
                if (!$util.isInteger(message.floor) && !(message.floor && $util.isInteger(message.floor.low) && $util.isInteger(message.floor.high)))
                    return "floor: integer|Long expected";
            if (message.identityCode != null && $Object.hasOwnProperty.call(message, "identityCode"))
                if (!$util.isString(message.identityCode))
                    return "identityCode: string expected";
            if (message.content != null && $Object.hasOwnProperty.call(message, "content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.likeCount != null && $Object.hasOwnProperty.call(message, "likeCount"))
                if (!$util.isInteger(message.likeCount) && !(message.likeCount && $util.isInteger(message.likeCount.low) && $util.isInteger(message.likeCount.high)))
                    return "likeCount: integer|Long expected";
            if (message.hateCount != null && $Object.hasOwnProperty.call(message, "hateCount"))
                if (!$util.isInteger(message.hateCount) && !(message.hateCount && $util.isInteger(message.hateCount.low) && $util.isInteger(message.hateCount.high)))
                    return "hateCount: integer|Long expected";
            if (message.status != null && $Object.hasOwnProperty.call(message, "status"))
                if (typeof message.status !== "number" || (message.status | 0) !== message.status)
                    return "status: enum value expected";
            if (message.replyToPostId != null && $Object.hasOwnProperty.call(message, "replyToPostId")) {
                let error = $root.model.UInt64Value.verify(message.replyToPostId, _depth + 1);
                if (error)
                    return "replyToPostId." + error;
            }
            if (message.replyToIdentityCode != null && $Object.hasOwnProperty.call(message, "replyToIdentityCode")) {
                let error = $root.model.StringValue.verify(message.replyToIdentityCode, _depth + 1);
                if (error)
                    return "replyToIdentityCode." + error;
            }
            if (message.replyToFloor != null && $Object.hasOwnProperty.call(message, "replyToFloor")) {
                let error = $root.model.UInt64Value.verify(message.replyToFloor, _depth + 1);
                if (error)
                    return "replyToFloor." + error;
            }
            if (message.isLike != null && $Object.hasOwnProperty.call(message, "isLike"))
                if (typeof message.isLike !== "boolean")
                    return "isLike: boolean expected";
            if (message.isHate != null && $Object.hasOwnProperty.call(message, "isHate"))
                if (typeof message.isHate !== "boolean")
                    return "isHate: boolean expected";
            if (message.identity != null && $Object.hasOwnProperty.call(message, "identity")) {
                let error = $root.model.Identity.verify(message.identity, _depth + 1);
                if (error)
                    return "identity." + error;
            }
            if (message.replyToPost != null && $Object.hasOwnProperty.call(message, "replyToPost")) {
                let error = $root.model.Post.verify(message.replyToPost, _depth + 1);
                if (error)
                    return "replyToPost." + error;
            }
            if (message.thread != null && $Object.hasOwnProperty.call(message, "thread")) {
                let error = $root.model.Thread.verify(message.thread, _depth + 1);
                if (error)
                    return "thread." + error;
            }
            if (message.hideIdentity != null && $Object.hasOwnProperty.call(message, "hideIdentity")) {
                let error = $root.model.BoolValue.verify(message.hideIdentity, _depth + 1);
                if (error)
                    return "hideIdentity." + error;
            }
            if (message.userThreadIdentityId != null && $Object.hasOwnProperty.call(message, "userThreadIdentityId")) {
                let error = $root.model.UInt64Value.verify(message.userThreadIdentityId, _depth + 1);
                if (error)
                    return "userThreadIdentityId." + error;
            }
            if (message.userThreadIdentity != null && $Object.hasOwnProperty.call(message, "userThreadIdentity")) {
                let error = $root.model.UserThreadIdentity.verify(message.userThreadIdentity, _depth + 1);
                if (error)
                    return "userThreadIdentity." + error;
            }
            if (message.appreciationCount != null && $Object.hasOwnProperty.call(message, "appreciationCount"))
                if (!$util.isInteger(message.appreciationCount) && !(message.appreciationCount && $util.isInteger(message.appreciationCount.low) && $util.isInteger(message.appreciationCount.high)))
                    return "appreciationCount: integer|Long expected";
            if (message.isAppreciated != null && $Object.hasOwnProperty.call(message, "isAppreciated"))
                if (typeof message.isAppreciated !== "boolean")
                    return "isAppreciated: boolean expected";
            if (message.canDelete != null && $Object.hasOwnProperty.call(message, "canDelete"))
                if (typeof message.canDelete !== "boolean")
                    return "canDelete: boolean expected";
            if (message.remark != null && $Object.hasOwnProperty.call(message, "remark"))
                if (!$util.isString(message.remark))
                    return "remark: string expected";
            if (message.hideReason != null && $Object.hasOwnProperty.call(message, "hideReason"))
                if (!$util.isString(message.hideReason))
                    return "hideReason: string expected";
            if (message.preview != null && $Object.hasOwnProperty.call(message, "preview"))
                if (!$util.isString(message.preview))
                    return "preview: string expected";
            if (message.disableHate != null && $Object.hasOwnProperty.call(message, "disableHate")) {
                let error = $root.model.BoolValue.verify(message.disableHate, _depth + 1);
                if (error)
                    return "disableHate." + error;
            }
            return null;
        };

        /**
         * Creates a Post message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.Post
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.Post} Post
         */
        Post.fromObject = function (object, _depth) {
            if (object instanceof $root.model.Post)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.Post: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.Post();
            if (object.model != null) {
                if (!$util.isObject(object.model))
                    throw $TypeError(".model.Post.model: object expected");
                message.model = $root.model.Model.fromObject(object.model, _depth + 1);
            }
            if (object.threadId != null)
                if (typeof object.threadId === "object" ? object.threadId.low || object.threadId.high : $Number(object.threadId) !== 0)
                    if ($util.Long)
                        message.threadId = $util.Long.fromValue(object.threadId, true);
                    else if (typeof object.threadId === "string")
                        message.threadId = $parseInt(object.threadId, 10);
                    else if (typeof object.threadId === "number")
                        message.threadId = object.threadId;
                    else if (typeof object.threadId === "object")
                        message.threadId = new $util.LongBits(object.threadId.low >>> 0, object.threadId.high >>> 0).toNumber(true);
            if (object.floor != null)
                if (typeof object.floor === "object" ? object.floor.low || object.floor.high : $Number(object.floor) !== 0)
                    if ($util.Long)
                        message.floor = $util.Long.fromValue(object.floor, true);
                    else if (typeof object.floor === "string")
                        message.floor = $parseInt(object.floor, 10);
                    else if (typeof object.floor === "number")
                        message.floor = object.floor;
                    else if (typeof object.floor === "object")
                        message.floor = new $util.LongBits(object.floor.low >>> 0, object.floor.high >>> 0).toNumber(true);
            if (object.identityCode != null)
                if (typeof object.identityCode !== "string" || object.identityCode.length)
                    message.identityCode = $String(object.identityCode);
            if (object.content != null)
                if (typeof object.content !== "string" || object.content.length)
                    message.content = $String(object.content);
            if (object.likeCount != null)
                if (typeof object.likeCount === "object" ? object.likeCount.low || object.likeCount.high : $Number(object.likeCount) !== 0)
                    if ($util.Long)
                        message.likeCount = $util.Long.fromValue(object.likeCount, true);
                    else if (typeof object.likeCount === "string")
                        message.likeCount = $parseInt(object.likeCount, 10);
                    else if (typeof object.likeCount === "number")
                        message.likeCount = object.likeCount;
                    else if (typeof object.likeCount === "object")
                        message.likeCount = new $util.LongBits(object.likeCount.low >>> 0, object.likeCount.high >>> 0).toNumber(true);
            if (object.hateCount != null)
                if (typeof object.hateCount === "object" ? object.hateCount.low || object.hateCount.high : $Number(object.hateCount) !== 0)
                    if ($util.Long)
                        message.hateCount = $util.Long.fromValue(object.hateCount, true);
                    else if (typeof object.hateCount === "string")
                        message.hateCount = $parseInt(object.hateCount, 10);
                    else if (typeof object.hateCount === "number")
                        message.hateCount = object.hateCount;
                    else if (typeof object.hateCount === "object")
                        message.hateCount = new $util.LongBits(object.hateCount.low >>> 0, object.hateCount.high >>> 0).toNumber(true);
            if (object.status !== 0 && (typeof object.status !== "string" || $root.model.PostStatus[object.status] !== 0))
                switch (object.status) {
                case "POSTSTATUSNORMAL":
                case 0:
                    message.status = 0;
                    break;
                case "POSTSTATUSCOLLAPSED":
                case 1:
                    message.status = 1;
                    break;
                case "POSTSTATUSKILLED":
                case 2:
                    message.status = 2;
                    break;
                case "POSTSTATUSHIDE":
                case 3:
                    message.status = 3;
                    break;
                default:
                    if (typeof object.status === "number" && (object.status | 0) === object.status)
                        message.status = object.status;
                }
            if (object.replyToPostId != null) {
                if (!$util.isObject(object.replyToPostId))
                    throw $TypeError(".model.Post.replyToPostId: object expected");
                message.replyToPostId = $root.model.UInt64Value.fromObject(object.replyToPostId, _depth + 1);
            }
            if (object.replyToIdentityCode != null) {
                if (!$util.isObject(object.replyToIdentityCode))
                    throw $TypeError(".model.Post.replyToIdentityCode: object expected");
                message.replyToIdentityCode = $root.model.StringValue.fromObject(object.replyToIdentityCode, _depth + 1);
            }
            if (object.replyToFloor != null) {
                if (!$util.isObject(object.replyToFloor))
                    throw $TypeError(".model.Post.replyToFloor: object expected");
                message.replyToFloor = $root.model.UInt64Value.fromObject(object.replyToFloor, _depth + 1);
            }
            if (object.isLike != null)
                if (object.isLike)
                    message.isLike = $Boolean(object.isLike);
            if (object.isHate != null)
                if (object.isHate)
                    message.isHate = $Boolean(object.isHate);
            if (object.identity != null) {
                if (!$util.isObject(object.identity))
                    throw $TypeError(".model.Post.identity: object expected");
                message.identity = $root.model.Identity.fromObject(object.identity, _depth + 1);
            }
            if (object.replyToPost != null) {
                if (!$util.isObject(object.replyToPost))
                    throw $TypeError(".model.Post.replyToPost: object expected");
                message.replyToPost = $root.model.Post.fromObject(object.replyToPost, _depth + 1);
            }
            if (object.thread != null) {
                if (!$util.isObject(object.thread))
                    throw $TypeError(".model.Post.thread: object expected");
                message.thread = $root.model.Thread.fromObject(object.thread, _depth + 1);
            }
            if (object.hideIdentity != null) {
                if (!$util.isObject(object.hideIdentity))
                    throw $TypeError(".model.Post.hideIdentity: object expected");
                message.hideIdentity = $root.model.BoolValue.fromObject(object.hideIdentity, _depth + 1);
            }
            if (object.userThreadIdentityId != null) {
                if (!$util.isObject(object.userThreadIdentityId))
                    throw $TypeError(".model.Post.userThreadIdentityId: object expected");
                message.userThreadIdentityId = $root.model.UInt64Value.fromObject(object.userThreadIdentityId, _depth + 1);
            }
            if (object.userThreadIdentity != null) {
                if (!$util.isObject(object.userThreadIdentity))
                    throw $TypeError(".model.Post.userThreadIdentity: object expected");
                message.userThreadIdentity = $root.model.UserThreadIdentity.fromObject(object.userThreadIdentity, _depth + 1);
            }
            if (object.appreciationCount != null)
                if (typeof object.appreciationCount === "object" ? object.appreciationCount.low || object.appreciationCount.high : $Number(object.appreciationCount) !== 0)
                    if ($util.Long)
                        message.appreciationCount = $util.Long.fromValue(object.appreciationCount, true);
                    else if (typeof object.appreciationCount === "string")
                        message.appreciationCount = $parseInt(object.appreciationCount, 10);
                    else if (typeof object.appreciationCount === "number")
                        message.appreciationCount = object.appreciationCount;
                    else if (typeof object.appreciationCount === "object")
                        message.appreciationCount = new $util.LongBits(object.appreciationCount.low >>> 0, object.appreciationCount.high >>> 0).toNumber(true);
            if (object.isAppreciated != null)
                if (object.isAppreciated)
                    message.isAppreciated = $Boolean(object.isAppreciated);
            if (object.canDelete != null)
                if (object.canDelete)
                    message.canDelete = $Boolean(object.canDelete);
            if (object.remark != null)
                if (typeof object.remark !== "string" || object.remark.length)
                    message.remark = $String(object.remark);
            if (object.hideReason != null)
                if (typeof object.hideReason !== "string" || object.hideReason.length)
                    message.hideReason = $String(object.hideReason);
            if (object.preview != null)
                if (typeof object.preview !== "string" || object.preview.length)
                    message.preview = $String(object.preview);
            if (object.disableHate != null) {
                if (!$util.isObject(object.disableHate))
                    throw $TypeError(".model.Post.disableHate: object expected");
                message.disableHate = $root.model.BoolValue.fromObject(object.disableHate, _depth + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a Post message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.Post
         * @static
         * @param {model.Post} message Post
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Post.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.model = null;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.threadId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.threadId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.floor = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.floor = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.identityCode = "";
                object.content = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.likeCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.likeCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.hateCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.hateCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.status = options.enums === $String ? "POSTSTATUSNORMAL" : 0;
                object.replyToPostId = null;
                object.replyToIdentityCode = null;
                object.replyToFloor = null;
                object.isLike = false;
                object.isHate = false;
                object.identity = null;
                object.replyToPost = null;
                object.thread = null;
                object.hideIdentity = null;
                object.userThreadIdentityId = null;
                object.userThreadIdentity = null;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.appreciationCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.appreciationCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.isAppreciated = false;
                object.canDelete = false;
                object.remark = "";
                object.hideReason = "";
                object.preview = "";
                object.disableHate = null;
            }
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                object.model = $root.model.Model.toObject(message.model, options, _depth + 1);
            if (message.threadId != null && $Object.hasOwnProperty.call(message, "threadId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.threadId = typeof message.threadId === "number" ? $BigInt(message.threadId) : $util.Long.fromBits(message.threadId.low >>> 0, message.threadId.high >>> 0, true).toBigInt();
                else if (typeof message.threadId === "number")
                    object.threadId = options.longs === $String ? $String(message.threadId) : message.threadId;
                else
                    object.threadId = options.longs === $String ? $util.Long.prototype.toString.call(message.threadId) : options.longs === $Number ? new $util.LongBits(message.threadId.low >>> 0, message.threadId.high >>> 0).toNumber(true) : message.threadId;
            if (message.floor != null && $Object.hasOwnProperty.call(message, "floor"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.floor = typeof message.floor === "number" ? $BigInt(message.floor) : $util.Long.fromBits(message.floor.low >>> 0, message.floor.high >>> 0, true).toBigInt();
                else if (typeof message.floor === "number")
                    object.floor = options.longs === $String ? $String(message.floor) : message.floor;
                else
                    object.floor = options.longs === $String ? $util.Long.prototype.toString.call(message.floor) : options.longs === $Number ? new $util.LongBits(message.floor.low >>> 0, message.floor.high >>> 0).toNumber(true) : message.floor;
            if (message.identityCode != null && $Object.hasOwnProperty.call(message, "identityCode"))
                object.identityCode = message.identityCode;
            if (message.content != null && $Object.hasOwnProperty.call(message, "content"))
                object.content = message.content;
            if (message.likeCount != null && $Object.hasOwnProperty.call(message, "likeCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.likeCount = typeof message.likeCount === "number" ? $BigInt(message.likeCount) : $util.Long.fromBits(message.likeCount.low >>> 0, message.likeCount.high >>> 0, true).toBigInt();
                else if (typeof message.likeCount === "number")
                    object.likeCount = options.longs === $String ? $String(message.likeCount) : message.likeCount;
                else
                    object.likeCount = options.longs === $String ? $util.Long.prototype.toString.call(message.likeCount) : options.longs === $Number ? new $util.LongBits(message.likeCount.low >>> 0, message.likeCount.high >>> 0).toNumber(true) : message.likeCount;
            if (message.hateCount != null && $Object.hasOwnProperty.call(message, "hateCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.hateCount = typeof message.hateCount === "number" ? $BigInt(message.hateCount) : $util.Long.fromBits(message.hateCount.low >>> 0, message.hateCount.high >>> 0, true).toBigInt();
                else if (typeof message.hateCount === "number")
                    object.hateCount = options.longs === $String ? $String(message.hateCount) : message.hateCount;
                else
                    object.hateCount = options.longs === $String ? $util.Long.prototype.toString.call(message.hateCount) : options.longs === $Number ? new $util.LongBits(message.hateCount.low >>> 0, message.hateCount.high >>> 0).toNumber(true) : message.hateCount;
            if (message.status != null && $Object.hasOwnProperty.call(message, "status"))
                object.status = options.enums === $String ? $root.model.PostStatus[message.status] === $undefined ? message.status : $root.model.PostStatus[message.status] : message.status;
            if (message.replyToPostId != null && $Object.hasOwnProperty.call(message, "replyToPostId"))
                object.replyToPostId = $root.model.UInt64Value.toObject(message.replyToPostId, options, _depth + 1);
            if (message.replyToIdentityCode != null && $Object.hasOwnProperty.call(message, "replyToIdentityCode"))
                object.replyToIdentityCode = $root.model.StringValue.toObject(message.replyToIdentityCode, options, _depth + 1);
            if (message.replyToFloor != null && $Object.hasOwnProperty.call(message, "replyToFloor"))
                object.replyToFloor = $root.model.UInt64Value.toObject(message.replyToFloor, options, _depth + 1);
            if (message.isLike != null && $Object.hasOwnProperty.call(message, "isLike"))
                object.isLike = message.isLike;
            if (message.isHate != null && $Object.hasOwnProperty.call(message, "isHate"))
                object.isHate = message.isHate;
            if (message.identity != null && $Object.hasOwnProperty.call(message, "identity"))
                object.identity = $root.model.Identity.toObject(message.identity, options, _depth + 1);
            if (message.replyToPost != null && $Object.hasOwnProperty.call(message, "replyToPost"))
                object.replyToPost = $root.model.Post.toObject(message.replyToPost, options, _depth + 1);
            if (message.thread != null && $Object.hasOwnProperty.call(message, "thread"))
                object.thread = $root.model.Thread.toObject(message.thread, options, _depth + 1);
            if (message.hideIdentity != null && $Object.hasOwnProperty.call(message, "hideIdentity"))
                object.hideIdentity = $root.model.BoolValue.toObject(message.hideIdentity, options, _depth + 1);
            if (message.userThreadIdentityId != null && $Object.hasOwnProperty.call(message, "userThreadIdentityId"))
                object.userThreadIdentityId = $root.model.UInt64Value.toObject(message.userThreadIdentityId, options, _depth + 1);
            if (message.userThreadIdentity != null && $Object.hasOwnProperty.call(message, "userThreadIdentity"))
                object.userThreadIdentity = $root.model.UserThreadIdentity.toObject(message.userThreadIdentity, options, _depth + 1);
            if (message.appreciationCount != null && $Object.hasOwnProperty.call(message, "appreciationCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.appreciationCount = typeof message.appreciationCount === "number" ? $BigInt(message.appreciationCount) : $util.Long.fromBits(message.appreciationCount.low >>> 0, message.appreciationCount.high >>> 0, true).toBigInt();
                else if (typeof message.appreciationCount === "number")
                    object.appreciationCount = options.longs === $String ? $String(message.appreciationCount) : message.appreciationCount;
                else
                    object.appreciationCount = options.longs === $String ? $util.Long.prototype.toString.call(message.appreciationCount) : options.longs === $Number ? new $util.LongBits(message.appreciationCount.low >>> 0, message.appreciationCount.high >>> 0).toNumber(true) : message.appreciationCount;
            if (message.isAppreciated != null && $Object.hasOwnProperty.call(message, "isAppreciated"))
                object.isAppreciated = message.isAppreciated;
            if (message.canDelete != null && $Object.hasOwnProperty.call(message, "canDelete"))
                object.canDelete = message.canDelete;
            if (message.remark != null && $Object.hasOwnProperty.call(message, "remark"))
                object.remark = message.remark;
            if (message.hideReason != null && $Object.hasOwnProperty.call(message, "hideReason"))
                object.hideReason = message.hideReason;
            if (message.preview != null && $Object.hasOwnProperty.call(message, "preview"))
                object.preview = message.preview;
            if (message.disableHate != null && $Object.hasOwnProperty.call(message, "disableHate"))
                object.disableHate = $root.model.BoolValue.toObject(message.disableHate, options, _depth + 1);
            return object;
        };

        /**
         * Converts this Post to JSON.
         * @function toJSON
         * @memberof model.Post
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Post.prototype.toJSON = function() {
            return Post.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Post
         * @function getTypeUrl
         * @memberof model.Post
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Post.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.Post";
        };

        return Post;
    })();

    model.UserThreadIdentity = (function() {

        /**
         * Properties of a UserThreadIdentity.
         * @typedef {Object} model.UserThreadIdentity.$Properties
         * @property {model.Model.$Properties|null} [model] UserThreadIdentity model
         * @property {number|Long|null} [threadId] UserThreadIdentity threadId
         * @property {number|Long|null} [userId] UserThreadIdentity userId
         * @property {number|Long|null} [index] UserThreadIdentity index
         * @property {model.Thread.$Properties|null} [thread] UserThreadIdentity thread
         * @property {model.User.$Properties|null} [user] UserThreadIdentity user
         * @property {string|null} [aliceCode] UserThreadIdentity aliceCode
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a UserThreadIdentity.
         * @memberof model
         * @interface IUserThreadIdentity
         * @augments model.UserThreadIdentity.$Properties
         * @deprecated Use model.UserThreadIdentity.$Properties instead.
         */

        /**
         * Shape of a UserThreadIdentity.
         * @typedef {model.UserThreadIdentity.$Properties} model.UserThreadIdentity.$Shape
         */

        /**
         * Constructs a new UserThreadIdentity.
         * @memberof model
         * @classdesc Represents a UserThreadIdentity.
         * @constructor
         * @param {model.UserThreadIdentity.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const UserThreadIdentity = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * UserThreadIdentity model.
         * @member {model.Model.$Properties|null|undefined} model
         * @memberof model.UserThreadIdentity
         * @instance
         */
        UserThreadIdentity.prototype.model = null;

        /**
         * UserThreadIdentity threadId.
         * @member {number|Long} threadId
         * @memberof model.UserThreadIdentity
         * @instance
         */
        UserThreadIdentity.prototype.threadId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * UserThreadIdentity userId.
         * @member {number|Long} userId
         * @memberof model.UserThreadIdentity
         * @instance
         */
        UserThreadIdentity.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * UserThreadIdentity index.
         * @member {number|Long} index
         * @memberof model.UserThreadIdentity
         * @instance
         */
        UserThreadIdentity.prototype.index = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * UserThreadIdentity thread.
         * @member {model.Thread.$Properties|null|undefined} thread
         * @memberof model.UserThreadIdentity
         * @instance
         */
        UserThreadIdentity.prototype.thread = null;

        /**
         * UserThreadIdentity user.
         * @member {model.User.$Properties|null|undefined} user
         * @memberof model.UserThreadIdentity
         * @instance
         */
        UserThreadIdentity.prototype.user = null;

        /**
         * UserThreadIdentity aliceCode.
         * @member {string} aliceCode
         * @memberof model.UserThreadIdentity
         * @instance
         */
        UserThreadIdentity.prototype.aliceCode = "";

        /**
         * Creates a new UserThreadIdentity instance using the specified properties.
         * @function create
         * @memberof model.UserThreadIdentity
         * @static
         * @param {model.UserThreadIdentity.$Properties=} [properties] Properties to set
         * @returns {model.UserThreadIdentity} UserThreadIdentity instance
         * @type {{
         *   (properties: model.UserThreadIdentity.$Shape): model.UserThreadIdentity & model.UserThreadIdentity.$Shape;
         *   (properties?: model.UserThreadIdentity.$Properties): model.UserThreadIdentity;
         * }}
         */
        UserThreadIdentity.create = function(properties) {
            return new UserThreadIdentity(properties);
        };

        /**
         * Encodes the specified UserThreadIdentity message. Does not implicitly {@link model.UserThreadIdentity.verify|verify} messages.
         * @function encode
         * @memberof model.UserThreadIdentity
         * @static
         * @param {model.UserThreadIdentity.$Properties} message UserThreadIdentity message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserThreadIdentity.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                $root.model.Model.encode(message.model, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.threadId != null && $Object.hasOwnProperty.call(message, "threadId") && (typeof message.threadId === "object" ? message.threadId.low || message.threadId.high : message.threadId !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.threadId);
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId") && (typeof message.userId === "object" ? message.userId.low || message.userId.high : message.userId !== 0))
                writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.userId);
            if (message.index != null && $Object.hasOwnProperty.call(message, "index") && (typeof message.index === "object" ? message.index.low || message.index.high : message.index !== 0))
                writer.uint32(/* id 4, wireType 0 =*/32).uint64(message.index);
            if (message.thread != null && $Object.hasOwnProperty.call(message, "thread"))
                $root.model.Thread.encode(message.thread, writer.uint32(/* id 5, wireType 2 =*/42).fork(), _depth + 1).ldelim();
            if (message.user != null && $Object.hasOwnProperty.call(message, "user"))
                $root.model.User.encode(message.user, writer.uint32(/* id 6, wireType 2 =*/50).fork(), _depth + 1).ldelim();
            if (message.aliceCode != null && $Object.hasOwnProperty.call(message, "aliceCode") && message.aliceCode !== "")
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.aliceCode);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified UserThreadIdentity message, length delimited. Does not implicitly {@link model.UserThreadIdentity.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.UserThreadIdentity
         * @static
         * @param {model.UserThreadIdentity.$Properties} message UserThreadIdentity message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserThreadIdentity.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a UserThreadIdentity message from the specified reader or buffer.
         * @function decode
         * @memberof model.UserThreadIdentity
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.UserThreadIdentity & model.UserThreadIdentity.$Shape} UserThreadIdentity
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserThreadIdentity.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.UserThreadIdentity();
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
                        message.model = $root.model.Model.decode(reader, reader.uint32(), $undefined, _depth + 1, message.model);
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.threadId = value;
                        else
                            delete message.threadId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.userId = value;
                        else
                            delete message.userId;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.index = value;
                        else
                            delete message.index;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        message.thread = $root.model.Thread.decode(reader, reader.uint32(), $undefined, _depth + 1, message.thread);
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        message.user = $root.model.User.decode(reader, reader.uint32(), $undefined, _depth + 1, message.user);
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.aliceCode = value;
                        else
                            delete message.aliceCode;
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
         * Decodes a UserThreadIdentity message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.UserThreadIdentity
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.UserThreadIdentity & model.UserThreadIdentity.$Shape} UserThreadIdentity
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserThreadIdentity.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserThreadIdentity message.
         * @function verify
         * @memberof model.UserThreadIdentity
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserThreadIdentity.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.model != null && $Object.hasOwnProperty.call(message, "model")) {
                let error = $root.model.Model.verify(message.model, _depth + 1);
                if (error)
                    return "model." + error;
            }
            if (message.threadId != null && $Object.hasOwnProperty.call(message, "threadId"))
                if (!$util.isInteger(message.threadId) && !(message.threadId && $util.isInteger(message.threadId.low) && $util.isInteger(message.threadId.high)))
                    return "threadId: integer|Long expected";
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.index != null && $Object.hasOwnProperty.call(message, "index"))
                if (!$util.isInteger(message.index) && !(message.index && $util.isInteger(message.index.low) && $util.isInteger(message.index.high)))
                    return "index: integer|Long expected";
            if (message.thread != null && $Object.hasOwnProperty.call(message, "thread")) {
                let error = $root.model.Thread.verify(message.thread, _depth + 1);
                if (error)
                    return "thread." + error;
            }
            if (message.user != null && $Object.hasOwnProperty.call(message, "user")) {
                let error = $root.model.User.verify(message.user, _depth + 1);
                if (error)
                    return "user." + error;
            }
            if (message.aliceCode != null && $Object.hasOwnProperty.call(message, "aliceCode"))
                if (!$util.isString(message.aliceCode))
                    return "aliceCode: string expected";
            return null;
        };

        /**
         * Creates a UserThreadIdentity message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.UserThreadIdentity
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.UserThreadIdentity} UserThreadIdentity
         */
        UserThreadIdentity.fromObject = function (object, _depth) {
            if (object instanceof $root.model.UserThreadIdentity)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.UserThreadIdentity: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.UserThreadIdentity();
            if (object.model != null) {
                if (!$util.isObject(object.model))
                    throw $TypeError(".model.UserThreadIdentity.model: object expected");
                message.model = $root.model.Model.fromObject(object.model, _depth + 1);
            }
            if (object.threadId != null)
                if (typeof object.threadId === "object" ? object.threadId.low || object.threadId.high : $Number(object.threadId) !== 0)
                    if ($util.Long)
                        message.threadId = $util.Long.fromValue(object.threadId, true);
                    else if (typeof object.threadId === "string")
                        message.threadId = $parseInt(object.threadId, 10);
                    else if (typeof object.threadId === "number")
                        message.threadId = object.threadId;
                    else if (typeof object.threadId === "object")
                        message.threadId = new $util.LongBits(object.threadId.low >>> 0, object.threadId.high >>> 0).toNumber(true);
            if (object.userId != null)
                if (typeof object.userId === "object" ? object.userId.low || object.userId.high : $Number(object.userId) !== 0)
                    if ($util.Long)
                        message.userId = $util.Long.fromValue(object.userId, true);
                    else if (typeof object.userId === "string")
                        message.userId = $parseInt(object.userId, 10);
                    else if (typeof object.userId === "number")
                        message.userId = object.userId;
                    else if (typeof object.userId === "object")
                        message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber(true);
            if (object.index != null)
                if (typeof object.index === "object" ? object.index.low || object.index.high : $Number(object.index) !== 0)
                    if ($util.Long)
                        message.index = $util.Long.fromValue(object.index, true);
                    else if (typeof object.index === "string")
                        message.index = $parseInt(object.index, 10);
                    else if (typeof object.index === "number")
                        message.index = object.index;
                    else if (typeof object.index === "object")
                        message.index = new $util.LongBits(object.index.low >>> 0, object.index.high >>> 0).toNumber(true);
            if (object.thread != null) {
                if (!$util.isObject(object.thread))
                    throw $TypeError(".model.UserThreadIdentity.thread: object expected");
                message.thread = $root.model.Thread.fromObject(object.thread, _depth + 1);
            }
            if (object.user != null) {
                if (!$util.isObject(object.user))
                    throw $TypeError(".model.UserThreadIdentity.user: object expected");
                message.user = $root.model.User.fromObject(object.user, _depth + 1);
            }
            if (object.aliceCode != null)
                if (typeof object.aliceCode !== "string" || object.aliceCode.length)
                    message.aliceCode = $String(object.aliceCode);
            return message;
        };

        /**
         * Creates a plain object from a UserThreadIdentity message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.UserThreadIdentity
         * @static
         * @param {model.UserThreadIdentity} message UserThreadIdentity
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UserThreadIdentity.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.model = null;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.threadId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.threadId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.userId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.userId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.index = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.index = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.thread = null;
                object.user = null;
                object.aliceCode = "";
            }
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                object.model = $root.model.Model.toObject(message.model, options, _depth + 1);
            if (message.threadId != null && $Object.hasOwnProperty.call(message, "threadId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.threadId = typeof message.threadId === "number" ? $BigInt(message.threadId) : $util.Long.fromBits(message.threadId.low >>> 0, message.threadId.high >>> 0, true).toBigInt();
                else if (typeof message.threadId === "number")
                    object.threadId = options.longs === $String ? $String(message.threadId) : message.threadId;
                else
                    object.threadId = options.longs === $String ? $util.Long.prototype.toString.call(message.threadId) : options.longs === $Number ? new $util.LongBits(message.threadId.low >>> 0, message.threadId.high >>> 0).toNumber(true) : message.threadId;
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.userId = typeof message.userId === "number" ? $BigInt(message.userId) : $util.Long.fromBits(message.userId.low >>> 0, message.userId.high >>> 0, true).toBigInt();
                else if (typeof message.userId === "number")
                    object.userId = options.longs === $String ? $String(message.userId) : message.userId;
                else
                    object.userId = options.longs === $String ? $util.Long.prototype.toString.call(message.userId) : options.longs === $Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber(true) : message.userId;
            if (message.index != null && $Object.hasOwnProperty.call(message, "index"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.index = typeof message.index === "number" ? $BigInt(message.index) : $util.Long.fromBits(message.index.low >>> 0, message.index.high >>> 0, true).toBigInt();
                else if (typeof message.index === "number")
                    object.index = options.longs === $String ? $String(message.index) : message.index;
                else
                    object.index = options.longs === $String ? $util.Long.prototype.toString.call(message.index) : options.longs === $Number ? new $util.LongBits(message.index.low >>> 0, message.index.high >>> 0).toNumber(true) : message.index;
            if (message.thread != null && $Object.hasOwnProperty.call(message, "thread"))
                object.thread = $root.model.Thread.toObject(message.thread, options, _depth + 1);
            if (message.user != null && $Object.hasOwnProperty.call(message, "user"))
                object.user = $root.model.User.toObject(message.user, options, _depth + 1);
            if (message.aliceCode != null && $Object.hasOwnProperty.call(message, "aliceCode"))
                object.aliceCode = message.aliceCode;
            return object;
        };

        /**
         * Converts this UserThreadIdentity to JSON.
         * @function toJSON
         * @memberof model.UserThreadIdentity
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UserThreadIdentity.prototype.toJSON = function() {
            return UserThreadIdentity.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for UserThreadIdentity
         * @function getTypeUrl
         * @memberof model.UserThreadIdentity
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        UserThreadIdentity.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.UserThreadIdentity";
        };

        return UserThreadIdentity;
    })();

    model.Setting = (function() {

        /**
         * Properties of a Setting.
         * @typedef {Object} model.Setting.$Properties
         * @property {model.Model.$Properties|null} [model] Setting model
         * @property {number|Long|null} [userId] Setting userId
         * @property {string|null} [filteredWords] Setting filteredWords
         * @property {string|null} [filteredTagIds] Setting filteredTagIds
         * @property {model.BoolValue.$Properties|null} [inactiveRead] Setting inactiveRead
         * @property {model.BoolValue.$Properties|null} [hideBadPosts] Setting hideBadPosts
         * @property {model.BoolValue.$Properties|null} [hideBadThreads] Setting hideBadThreads
         * @property {model.BoolValue.$Properties|null} [enablePushNotifications] Setting enablePushNotifications
         * @property {model.BoolValue.$Properties|null} [enableUtilities] Setting enableUtilities
         * @property {string|null} [filteredCategoryIds] Setting filteredCategoryIds
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a Setting.
         * @memberof model
         * @interface ISetting
         * @augments model.Setting.$Properties
         * @deprecated Use model.Setting.$Properties instead.
         */

        /**
         * Shape of a Setting.
         * @typedef {model.Setting.$Properties} model.Setting.$Shape
         */

        /**
         * Constructs a new Setting.
         * @memberof model
         * @classdesc Represents a Setting.
         * @constructor
         * @param {model.Setting.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Setting = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Setting model.
         * @member {model.Model.$Properties|null|undefined} model
         * @memberof model.Setting
         * @instance
         */
        Setting.prototype.model = null;

        /**
         * Setting userId.
         * @member {number|Long} userId
         * @memberof model.Setting
         * @instance
         */
        Setting.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Setting filteredWords.
         * @member {string} filteredWords
         * @memberof model.Setting
         * @instance
         */
        Setting.prototype.filteredWords = "";

        /**
         * Setting filteredTagIds.
         * @member {string} filteredTagIds
         * @memberof model.Setting
         * @instance
         */
        Setting.prototype.filteredTagIds = "";

        /**
         * Setting inactiveRead.
         * @member {model.BoolValue.$Properties|null|undefined} inactiveRead
         * @memberof model.Setting
         * @instance
         */
        Setting.prototype.inactiveRead = null;

        /**
         * Setting hideBadPosts.
         * @member {model.BoolValue.$Properties|null|undefined} hideBadPosts
         * @memberof model.Setting
         * @instance
         */
        Setting.prototype.hideBadPosts = null;

        /**
         * Setting hideBadThreads.
         * @member {model.BoolValue.$Properties|null|undefined} hideBadThreads
         * @memberof model.Setting
         * @instance
         */
        Setting.prototype.hideBadThreads = null;

        /**
         * Setting enablePushNotifications.
         * @member {model.BoolValue.$Properties|null|undefined} enablePushNotifications
         * @memberof model.Setting
         * @instance
         */
        Setting.prototype.enablePushNotifications = null;

        /**
         * Setting enableUtilities.
         * @member {model.BoolValue.$Properties|null|undefined} enableUtilities
         * @memberof model.Setting
         * @instance
         */
        Setting.prototype.enableUtilities = null;

        /**
         * Setting filteredCategoryIds.
         * @member {string} filteredCategoryIds
         * @memberof model.Setting
         * @instance
         */
        Setting.prototype.filteredCategoryIds = "";

        /**
         * Creates a new Setting instance using the specified properties.
         * @function create
         * @memberof model.Setting
         * @static
         * @param {model.Setting.$Properties=} [properties] Properties to set
         * @returns {model.Setting} Setting instance
         * @type {{
         *   (properties: model.Setting.$Shape): model.Setting & model.Setting.$Shape;
         *   (properties?: model.Setting.$Properties): model.Setting;
         * }}
         */
        Setting.create = function(properties) {
            return new Setting(properties);
        };

        /**
         * Encodes the specified Setting message. Does not implicitly {@link model.Setting.verify|verify} messages.
         * @function encode
         * @memberof model.Setting
         * @static
         * @param {model.Setting.$Properties} message Setting message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Setting.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                $root.model.Model.encode(message.model, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId") && (typeof message.userId === "object" ? message.userId.low || message.userId.high : message.userId !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.userId);
            if (message.filteredWords != null && $Object.hasOwnProperty.call(message, "filteredWords") && message.filteredWords !== "")
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.filteredWords);
            if (message.filteredTagIds != null && $Object.hasOwnProperty.call(message, "filteredTagIds") && message.filteredTagIds !== "")
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.filteredTagIds);
            if (message.inactiveRead != null && $Object.hasOwnProperty.call(message, "inactiveRead"))
                $root.model.BoolValue.encode(message.inactiveRead, writer.uint32(/* id 5, wireType 2 =*/42).fork(), _depth + 1).ldelim();
            if (message.hideBadPosts != null && $Object.hasOwnProperty.call(message, "hideBadPosts"))
                $root.model.BoolValue.encode(message.hideBadPosts, writer.uint32(/* id 6, wireType 2 =*/50).fork(), _depth + 1).ldelim();
            if (message.hideBadThreads != null && $Object.hasOwnProperty.call(message, "hideBadThreads"))
                $root.model.BoolValue.encode(message.hideBadThreads, writer.uint32(/* id 7, wireType 2 =*/58).fork(), _depth + 1).ldelim();
            if (message.enablePushNotifications != null && $Object.hasOwnProperty.call(message, "enablePushNotifications"))
                $root.model.BoolValue.encode(message.enablePushNotifications, writer.uint32(/* id 8, wireType 2 =*/66).fork(), _depth + 1).ldelim();
            if (message.enableUtilities != null && $Object.hasOwnProperty.call(message, "enableUtilities"))
                $root.model.BoolValue.encode(message.enableUtilities, writer.uint32(/* id 9, wireType 2 =*/74).fork(), _depth + 1).ldelim();
            if (message.filteredCategoryIds != null && $Object.hasOwnProperty.call(message, "filteredCategoryIds") && message.filteredCategoryIds !== "")
                writer.uint32(/* id 10, wireType 2 =*/82).string(message.filteredCategoryIds);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Setting message, length delimited. Does not implicitly {@link model.Setting.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.Setting
         * @static
         * @param {model.Setting.$Properties} message Setting message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Setting.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a Setting message from the specified reader or buffer.
         * @function decode
         * @memberof model.Setting
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.Setting & model.Setting.$Shape} Setting
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Setting.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.Setting();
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
                        message.model = $root.model.Model.decode(reader, reader.uint32(), $undefined, _depth + 1, message.model);
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.userId = value;
                        else
                            delete message.userId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.filteredWords = value;
                        else
                            delete message.filteredWords;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.filteredTagIds = value;
                        else
                            delete message.filteredTagIds;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        message.inactiveRead = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.inactiveRead);
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        message.hideBadPosts = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.hideBadPosts);
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        message.hideBadThreads = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.hideBadThreads);
                        continue;
                    }
                case 8: {
                        if (wireType !== 2)
                            break;
                        message.enablePushNotifications = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.enablePushNotifications);
                        continue;
                    }
                case 9: {
                        if (wireType !== 2)
                            break;
                        message.enableUtilities = $root.model.BoolValue.decode(reader, reader.uint32(), $undefined, _depth + 1, message.enableUtilities);
                        continue;
                    }
                case 10: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.filteredCategoryIds = value;
                        else
                            delete message.filteredCategoryIds;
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
         * Decodes a Setting message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.Setting
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.Setting & model.Setting.$Shape} Setting
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Setting.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Setting message.
         * @function verify
         * @memberof model.Setting
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Setting.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.model != null && $Object.hasOwnProperty.call(message, "model")) {
                let error = $root.model.Model.verify(message.model, _depth + 1);
                if (error)
                    return "model." + error;
            }
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.filteredWords != null && $Object.hasOwnProperty.call(message, "filteredWords"))
                if (!$util.isString(message.filteredWords))
                    return "filteredWords: string expected";
            if (message.filteredTagIds != null && $Object.hasOwnProperty.call(message, "filteredTagIds"))
                if (!$util.isString(message.filteredTagIds))
                    return "filteredTagIds: string expected";
            if (message.inactiveRead != null && $Object.hasOwnProperty.call(message, "inactiveRead")) {
                let error = $root.model.BoolValue.verify(message.inactiveRead, _depth + 1);
                if (error)
                    return "inactiveRead." + error;
            }
            if (message.hideBadPosts != null && $Object.hasOwnProperty.call(message, "hideBadPosts")) {
                let error = $root.model.BoolValue.verify(message.hideBadPosts, _depth + 1);
                if (error)
                    return "hideBadPosts." + error;
            }
            if (message.hideBadThreads != null && $Object.hasOwnProperty.call(message, "hideBadThreads")) {
                let error = $root.model.BoolValue.verify(message.hideBadThreads, _depth + 1);
                if (error)
                    return "hideBadThreads." + error;
            }
            if (message.enablePushNotifications != null && $Object.hasOwnProperty.call(message, "enablePushNotifications")) {
                let error = $root.model.BoolValue.verify(message.enablePushNotifications, _depth + 1);
                if (error)
                    return "enablePushNotifications." + error;
            }
            if (message.enableUtilities != null && $Object.hasOwnProperty.call(message, "enableUtilities")) {
                let error = $root.model.BoolValue.verify(message.enableUtilities, _depth + 1);
                if (error)
                    return "enableUtilities." + error;
            }
            if (message.filteredCategoryIds != null && $Object.hasOwnProperty.call(message, "filteredCategoryIds"))
                if (!$util.isString(message.filteredCategoryIds))
                    return "filteredCategoryIds: string expected";
            return null;
        };

        /**
         * Creates a Setting message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.Setting
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.Setting} Setting
         */
        Setting.fromObject = function (object, _depth) {
            if (object instanceof $root.model.Setting)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.Setting: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.Setting();
            if (object.model != null) {
                if (!$util.isObject(object.model))
                    throw $TypeError(".model.Setting.model: object expected");
                message.model = $root.model.Model.fromObject(object.model, _depth + 1);
            }
            if (object.userId != null)
                if (typeof object.userId === "object" ? object.userId.low || object.userId.high : $Number(object.userId) !== 0)
                    if ($util.Long)
                        message.userId = $util.Long.fromValue(object.userId, true);
                    else if (typeof object.userId === "string")
                        message.userId = $parseInt(object.userId, 10);
                    else if (typeof object.userId === "number")
                        message.userId = object.userId;
                    else if (typeof object.userId === "object")
                        message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber(true);
            if (object.filteredWords != null)
                if (typeof object.filteredWords !== "string" || object.filteredWords.length)
                    message.filteredWords = $String(object.filteredWords);
            if (object.filteredTagIds != null)
                if (typeof object.filteredTagIds !== "string" || object.filteredTagIds.length)
                    message.filteredTagIds = $String(object.filteredTagIds);
            if (object.inactiveRead != null) {
                if (!$util.isObject(object.inactiveRead))
                    throw $TypeError(".model.Setting.inactiveRead: object expected");
                message.inactiveRead = $root.model.BoolValue.fromObject(object.inactiveRead, _depth + 1);
            }
            if (object.hideBadPosts != null) {
                if (!$util.isObject(object.hideBadPosts))
                    throw $TypeError(".model.Setting.hideBadPosts: object expected");
                message.hideBadPosts = $root.model.BoolValue.fromObject(object.hideBadPosts, _depth + 1);
            }
            if (object.hideBadThreads != null) {
                if (!$util.isObject(object.hideBadThreads))
                    throw $TypeError(".model.Setting.hideBadThreads: object expected");
                message.hideBadThreads = $root.model.BoolValue.fromObject(object.hideBadThreads, _depth + 1);
            }
            if (object.enablePushNotifications != null) {
                if (!$util.isObject(object.enablePushNotifications))
                    throw $TypeError(".model.Setting.enablePushNotifications: object expected");
                message.enablePushNotifications = $root.model.BoolValue.fromObject(object.enablePushNotifications, _depth + 1);
            }
            if (object.enableUtilities != null) {
                if (!$util.isObject(object.enableUtilities))
                    throw $TypeError(".model.Setting.enableUtilities: object expected");
                message.enableUtilities = $root.model.BoolValue.fromObject(object.enableUtilities, _depth + 1);
            }
            if (object.filteredCategoryIds != null)
                if (typeof object.filteredCategoryIds !== "string" || object.filteredCategoryIds.length)
                    message.filteredCategoryIds = $String(object.filteredCategoryIds);
            return message;
        };

        /**
         * Creates a plain object from a Setting message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.Setting
         * @static
         * @param {model.Setting} message Setting
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Setting.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.model = null;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.userId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.userId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.filteredWords = "";
                object.filteredTagIds = "";
                object.inactiveRead = null;
                object.hideBadPosts = null;
                object.hideBadThreads = null;
                object.enablePushNotifications = null;
                object.enableUtilities = null;
                object.filteredCategoryIds = "";
            }
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                object.model = $root.model.Model.toObject(message.model, options, _depth + 1);
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.userId = typeof message.userId === "number" ? $BigInt(message.userId) : $util.Long.fromBits(message.userId.low >>> 0, message.userId.high >>> 0, true).toBigInt();
                else if (typeof message.userId === "number")
                    object.userId = options.longs === $String ? $String(message.userId) : message.userId;
                else
                    object.userId = options.longs === $String ? $util.Long.prototype.toString.call(message.userId) : options.longs === $Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber(true) : message.userId;
            if (message.filteredWords != null && $Object.hasOwnProperty.call(message, "filteredWords"))
                object.filteredWords = message.filteredWords;
            if (message.filteredTagIds != null && $Object.hasOwnProperty.call(message, "filteredTagIds"))
                object.filteredTagIds = message.filteredTagIds;
            if (message.inactiveRead != null && $Object.hasOwnProperty.call(message, "inactiveRead"))
                object.inactiveRead = $root.model.BoolValue.toObject(message.inactiveRead, options, _depth + 1);
            if (message.hideBadPosts != null && $Object.hasOwnProperty.call(message, "hideBadPosts"))
                object.hideBadPosts = $root.model.BoolValue.toObject(message.hideBadPosts, options, _depth + 1);
            if (message.hideBadThreads != null && $Object.hasOwnProperty.call(message, "hideBadThreads"))
                object.hideBadThreads = $root.model.BoolValue.toObject(message.hideBadThreads, options, _depth + 1);
            if (message.enablePushNotifications != null && $Object.hasOwnProperty.call(message, "enablePushNotifications"))
                object.enablePushNotifications = $root.model.BoolValue.toObject(message.enablePushNotifications, options, _depth + 1);
            if (message.enableUtilities != null && $Object.hasOwnProperty.call(message, "enableUtilities"))
                object.enableUtilities = $root.model.BoolValue.toObject(message.enableUtilities, options, _depth + 1);
            if (message.filteredCategoryIds != null && $Object.hasOwnProperty.call(message, "filteredCategoryIds"))
                object.filteredCategoryIds = message.filteredCategoryIds;
            return object;
        };

        /**
         * Converts this Setting to JSON.
         * @function toJSON
         * @memberof model.Setting
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Setting.prototype.toJSON = function() {
            return Setting.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Setting
         * @function getTypeUrl
         * @memberof model.Setting
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Setting.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.Setting";
        };

        return Setting;
    })();

    model.UserFish = (function() {

        /**
         * Properties of a UserFish.
         * @typedef {Object} model.UserFish.$Properties
         * @property {model.Model.$Properties|null} [model] UserFish model
         * @property {number|Long|null} [userId] UserFish userId
         * @property {number|null} [fishCount] UserFish fishCount
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a UserFish.
         * @memberof model
         * @interface IUserFish
         * @augments model.UserFish.$Properties
         * @deprecated Use model.UserFish.$Properties instead.
         */

        /**
         * Shape of a UserFish.
         * @typedef {model.UserFish.$Properties} model.UserFish.$Shape
         */

        /**
         * Constructs a new UserFish.
         * @memberof model
         * @classdesc Represents a UserFish.
         * @constructor
         * @param {model.UserFish.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const UserFish = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * UserFish model.
         * @member {model.Model.$Properties|null|undefined} model
         * @memberof model.UserFish
         * @instance
         */
        UserFish.prototype.model = null;

        /**
         * UserFish userId.
         * @member {number|Long} userId
         * @memberof model.UserFish
         * @instance
         */
        UserFish.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * UserFish fishCount.
         * @member {number} fishCount
         * @memberof model.UserFish
         * @instance
         */
        UserFish.prototype.fishCount = 0;

        /**
         * Creates a new UserFish instance using the specified properties.
         * @function create
         * @memberof model.UserFish
         * @static
         * @param {model.UserFish.$Properties=} [properties] Properties to set
         * @returns {model.UserFish} UserFish instance
         * @type {{
         *   (properties: model.UserFish.$Shape): model.UserFish & model.UserFish.$Shape;
         *   (properties?: model.UserFish.$Properties): model.UserFish;
         * }}
         */
        UserFish.create = function(properties) {
            return new UserFish(properties);
        };

        /**
         * Encodes the specified UserFish message. Does not implicitly {@link model.UserFish.verify|verify} messages.
         * @function encode
         * @memberof model.UserFish
         * @static
         * @param {model.UserFish.$Properties} message UserFish message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserFish.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                $root.model.Model.encode(message.model, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId") && (typeof message.userId === "object" ? message.userId.low || message.userId.high : message.userId !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.userId);
            if (message.fishCount != null && $Object.hasOwnProperty.call(message, "fishCount") && !$Object.is(message.fishCount, 0))
                writer.uint32(/* id 3, wireType 1 =*/25).double(message.fishCount);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified UserFish message, length delimited. Does not implicitly {@link model.UserFish.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.UserFish
         * @static
         * @param {model.UserFish.$Properties} message UserFish message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserFish.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a UserFish message from the specified reader or buffer.
         * @function decode
         * @memberof model.UserFish
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.UserFish & model.UserFish.$Shape} UserFish
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserFish.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.UserFish();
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
                        message.model = $root.model.Model.decode(reader, reader.uint32(), $undefined, _depth + 1, message.model);
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.userId = value;
                        else
                            delete message.userId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 1)
                            break;
                        if (!$Object.is(value = reader.double(), 0))
                            message.fishCount = value;
                        else
                            delete message.fishCount;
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
         * Decodes a UserFish message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.UserFish
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.UserFish & model.UserFish.$Shape} UserFish
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserFish.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserFish message.
         * @function verify
         * @memberof model.UserFish
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserFish.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.model != null && $Object.hasOwnProperty.call(message, "model")) {
                let error = $root.model.Model.verify(message.model, _depth + 1);
                if (error)
                    return "model." + error;
            }
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.fishCount != null && $Object.hasOwnProperty.call(message, "fishCount"))
                if (typeof message.fishCount !== "number")
                    return "fishCount: number expected";
            return null;
        };

        /**
         * Creates a UserFish message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.UserFish
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.UserFish} UserFish
         */
        UserFish.fromObject = function (object, _depth) {
            if (object instanceof $root.model.UserFish)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.UserFish: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.UserFish();
            if (object.model != null) {
                if (!$util.isObject(object.model))
                    throw $TypeError(".model.UserFish.model: object expected");
                message.model = $root.model.Model.fromObject(object.model, _depth + 1);
            }
            if (object.userId != null)
                if (typeof object.userId === "object" ? object.userId.low || object.userId.high : $Number(object.userId) !== 0)
                    if ($util.Long)
                        message.userId = $util.Long.fromValue(object.userId, true);
                    else if (typeof object.userId === "string")
                        message.userId = $parseInt(object.userId, 10);
                    else if (typeof object.userId === "number")
                        message.userId = object.userId;
                    else if (typeof object.userId === "object")
                        message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber(true);
            if (object.fishCount != null)
                if (!$Object.is($Number(object.fishCount), 0))
                    message.fishCount = $Number(object.fishCount);
            return message;
        };

        /**
         * Creates a plain object from a UserFish message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.UserFish
         * @static
         * @param {model.UserFish} message UserFish
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UserFish.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.model = null;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.userId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.userId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.fishCount = 0;
            }
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                object.model = $root.model.Model.toObject(message.model, options, _depth + 1);
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.userId = typeof message.userId === "number" ? $BigInt(message.userId) : $util.Long.fromBits(message.userId.low >>> 0, message.userId.high >>> 0, true).toBigInt();
                else if (typeof message.userId === "number")
                    object.userId = options.longs === $String ? $String(message.userId) : message.userId;
                else
                    object.userId = options.longs === $String ? $util.Long.prototype.toString.call(message.userId) : options.longs === $Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber(true) : message.userId;
            if (message.fishCount != null && $Object.hasOwnProperty.call(message, "fishCount"))
                object.fishCount = options.json && !$isFinite(message.fishCount) ? $String(message.fishCount) : message.fishCount;
            return object;
        };

        /**
         * Converts this UserFish to JSON.
         * @function toJSON
         * @memberof model.UserFish
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UserFish.prototype.toJSON = function() {
            return UserFish.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for UserFish
         * @function getTypeUrl
         * @memberof model.UserFish
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        UserFish.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.UserFish";
        };

        return UserFish;
    })();

    model.UserStat = (function() {

        /**
         * Properties of a UserStat.
         * @typedef {Object} model.UserStat.$Properties
         * @property {number|Long|null} [userId] UserStat userId
         * @property {number|Long|null} [likedCount] UserStat likedCount
         * @property {number|Long|null} [threadCount] UserStat threadCount
         * @property {number|Long|null} [appreciationCount] UserStat appreciationCount
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a UserStat.
         * @memberof model
         * @interface IUserStat
         * @augments model.UserStat.$Properties
         * @deprecated Use model.UserStat.$Properties instead.
         */

        /**
         * Shape of a UserStat.
         * @typedef {model.UserStat.$Properties} model.UserStat.$Shape
         */

        /**
         * Constructs a new UserStat.
         * @memberof model
         * @classdesc Represents a UserStat.
         * @constructor
         * @param {model.UserStat.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const UserStat = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * UserStat userId.
         * @member {number|Long} userId
         * @memberof model.UserStat
         * @instance
         */
        UserStat.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * UserStat likedCount.
         * @member {number|Long} likedCount
         * @memberof model.UserStat
         * @instance
         */
        UserStat.prototype.likedCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserStat threadCount.
         * @member {number|Long} threadCount
         * @memberof model.UserStat
         * @instance
         */
        UserStat.prototype.threadCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserStat appreciationCount.
         * @member {number|Long} appreciationCount
         * @memberof model.UserStat
         * @instance
         */
        UserStat.prototype.appreciationCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new UserStat instance using the specified properties.
         * @function create
         * @memberof model.UserStat
         * @static
         * @param {model.UserStat.$Properties=} [properties] Properties to set
         * @returns {model.UserStat} UserStat instance
         * @type {{
         *   (properties: model.UserStat.$Shape): model.UserStat & model.UserStat.$Shape;
         *   (properties?: model.UserStat.$Properties): model.UserStat;
         * }}
         */
        UserStat.create = function(properties) {
            return new UserStat(properties);
        };

        /**
         * Encodes the specified UserStat message. Does not implicitly {@link model.UserStat.verify|verify} messages.
         * @function encode
         * @memberof model.UserStat
         * @static
         * @param {model.UserStat.$Properties} message UserStat message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserStat.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId") && (typeof message.userId === "object" ? message.userId.low || message.userId.high : message.userId !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.userId);
            if (message.likedCount != null && $Object.hasOwnProperty.call(message, "likedCount") && (typeof message.likedCount === "object" ? message.likedCount.low || message.likedCount.high : message.likedCount !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.likedCount);
            if (message.threadCount != null && $Object.hasOwnProperty.call(message, "threadCount") && (typeof message.threadCount === "object" ? message.threadCount.low || message.threadCount.high : message.threadCount !== 0))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.threadCount);
            if (message.appreciationCount != null && $Object.hasOwnProperty.call(message, "appreciationCount") && (typeof message.appreciationCount === "object" ? message.appreciationCount.low || message.appreciationCount.high : message.appreciationCount !== 0))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.appreciationCount);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified UserStat message, length delimited. Does not implicitly {@link model.UserStat.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.UserStat
         * @static
         * @param {model.UserStat.$Properties} message UserStat message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserStat.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a UserStat message from the specified reader or buffer.
         * @function decode
         * @memberof model.UserStat
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.UserStat & model.UserStat.$Shape} UserStat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserStat.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.UserStat();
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
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.userId = value;
                        else
                            delete message.userId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.likedCount = value;
                        else
                            delete message.likedCount;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.threadCount = value;
                        else
                            delete message.threadCount;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.appreciationCount = value;
                        else
                            delete message.appreciationCount;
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
         * Decodes a UserStat message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.UserStat
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.UserStat & model.UserStat.$Shape} UserStat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserStat.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserStat message.
         * @function verify
         * @memberof model.UserStat
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserStat.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.likedCount != null && $Object.hasOwnProperty.call(message, "likedCount"))
                if (!$util.isInteger(message.likedCount) && !(message.likedCount && $util.isInteger(message.likedCount.low) && $util.isInteger(message.likedCount.high)))
                    return "likedCount: integer|Long expected";
            if (message.threadCount != null && $Object.hasOwnProperty.call(message, "threadCount"))
                if (!$util.isInteger(message.threadCount) && !(message.threadCount && $util.isInteger(message.threadCount.low) && $util.isInteger(message.threadCount.high)))
                    return "threadCount: integer|Long expected";
            if (message.appreciationCount != null && $Object.hasOwnProperty.call(message, "appreciationCount"))
                if (!$util.isInteger(message.appreciationCount) && !(message.appreciationCount && $util.isInteger(message.appreciationCount.low) && $util.isInteger(message.appreciationCount.high)))
                    return "appreciationCount: integer|Long expected";
            return null;
        };

        /**
         * Creates a UserStat message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.UserStat
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.UserStat} UserStat
         */
        UserStat.fromObject = function (object, _depth) {
            if (object instanceof $root.model.UserStat)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.UserStat: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.UserStat();
            if (object.userId != null)
                if (typeof object.userId === "object" ? object.userId.low || object.userId.high : $Number(object.userId) !== 0)
                    if ($util.Long)
                        message.userId = $util.Long.fromValue(object.userId, true);
                    else if (typeof object.userId === "string")
                        message.userId = $parseInt(object.userId, 10);
                    else if (typeof object.userId === "number")
                        message.userId = object.userId;
                    else if (typeof object.userId === "object")
                        message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber(true);
            if (object.likedCount != null)
                if (typeof object.likedCount === "object" ? object.likedCount.low || object.likedCount.high : $Number(object.likedCount) !== 0)
                    if ($util.Long)
                        message.likedCount = $util.Long.fromValue(object.likedCount, false);
                    else if (typeof object.likedCount === "string")
                        message.likedCount = $parseInt(object.likedCount, 10);
                    else if (typeof object.likedCount === "number")
                        message.likedCount = object.likedCount;
                    else if (typeof object.likedCount === "object")
                        message.likedCount = new $util.LongBits(object.likedCount.low >>> 0, object.likedCount.high >>> 0).toNumber();
            if (object.threadCount != null)
                if (typeof object.threadCount === "object" ? object.threadCount.low || object.threadCount.high : $Number(object.threadCount) !== 0)
                    if ($util.Long)
                        message.threadCount = $util.Long.fromValue(object.threadCount, false);
                    else if (typeof object.threadCount === "string")
                        message.threadCount = $parseInt(object.threadCount, 10);
                    else if (typeof object.threadCount === "number")
                        message.threadCount = object.threadCount;
                    else if (typeof object.threadCount === "object")
                        message.threadCount = new $util.LongBits(object.threadCount.low >>> 0, object.threadCount.high >>> 0).toNumber();
            if (object.appreciationCount != null)
                if (typeof object.appreciationCount === "object" ? object.appreciationCount.low || object.appreciationCount.high : $Number(object.appreciationCount) !== 0)
                    if ($util.Long)
                        message.appreciationCount = $util.Long.fromValue(object.appreciationCount, false);
                    else if (typeof object.appreciationCount === "string")
                        message.appreciationCount = $parseInt(object.appreciationCount, 10);
                    else if (typeof object.appreciationCount === "number")
                        message.appreciationCount = object.appreciationCount;
                    else if (typeof object.appreciationCount === "object")
                        message.appreciationCount = new $util.LongBits(object.appreciationCount.low >>> 0, object.appreciationCount.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a UserStat message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.UserStat
         * @static
         * @param {model.UserStat} message UserStat
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UserStat.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.userId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.userId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.likedCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.likedCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.threadCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.threadCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.appreciationCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.appreciationCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.userId = typeof message.userId === "number" ? $BigInt(message.userId) : $util.Long.fromBits(message.userId.low >>> 0, message.userId.high >>> 0, true).toBigInt();
                else if (typeof message.userId === "number")
                    object.userId = options.longs === $String ? $String(message.userId) : message.userId;
                else
                    object.userId = options.longs === $String ? $util.Long.prototype.toString.call(message.userId) : options.longs === $Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber(true) : message.userId;
            if (message.likedCount != null && $Object.hasOwnProperty.call(message, "likedCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.likedCount = typeof message.likedCount === "number" ? $BigInt(message.likedCount) : $util.Long.fromBits(message.likedCount.low >>> 0, message.likedCount.high >>> 0, false).toBigInt();
                else if (typeof message.likedCount === "number")
                    object.likedCount = options.longs === $String ? $String(message.likedCount) : message.likedCount;
                else
                    object.likedCount = options.longs === $String ? $util.Long.prototype.toString.call(message.likedCount) : options.longs === $Number ? new $util.LongBits(message.likedCount.low >>> 0, message.likedCount.high >>> 0).toNumber() : message.likedCount;
            if (message.threadCount != null && $Object.hasOwnProperty.call(message, "threadCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.threadCount = typeof message.threadCount === "number" ? $BigInt(message.threadCount) : $util.Long.fromBits(message.threadCount.low >>> 0, message.threadCount.high >>> 0, false).toBigInt();
                else if (typeof message.threadCount === "number")
                    object.threadCount = options.longs === $String ? $String(message.threadCount) : message.threadCount;
                else
                    object.threadCount = options.longs === $String ? $util.Long.prototype.toString.call(message.threadCount) : options.longs === $Number ? new $util.LongBits(message.threadCount.low >>> 0, message.threadCount.high >>> 0).toNumber() : message.threadCount;
            if (message.appreciationCount != null && $Object.hasOwnProperty.call(message, "appreciationCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.appreciationCount = typeof message.appreciationCount === "number" ? $BigInt(message.appreciationCount) : $util.Long.fromBits(message.appreciationCount.low >>> 0, message.appreciationCount.high >>> 0, false).toBigInt();
                else if (typeof message.appreciationCount === "number")
                    object.appreciationCount = options.longs === $String ? $String(message.appreciationCount) : message.appreciationCount;
                else
                    object.appreciationCount = options.longs === $String ? $util.Long.prototype.toString.call(message.appreciationCount) : options.longs === $Number ? new $util.LongBits(message.appreciationCount.low >>> 0, message.appreciationCount.high >>> 0).toNumber() : message.appreciationCount;
            return object;
        };

        /**
         * Converts this UserStat to JSON.
         * @function toJSON
         * @memberof model.UserStat
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UserStat.prototype.toJSON = function() {
            return UserStat.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for UserStat
         * @function getTypeUrl
         * @memberof model.UserStat
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        UserStat.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.UserStat";
        };

        return UserStat;
    })();

    model.UserStatsResponse = (function() {

        /**
         * Properties of a UserStatsResponse.
         * @typedef {Object} model.UserStatsResponse.$Properties
         * @property {number|Long|null} [threadCount] UserStatsResponse threadCount
         * @property {number|Long|null} [postCount] UserStatsResponse postCount
         * @property {number|Long|null} [gotLikeCount] UserStatsResponse gotLikeCount
         * @property {number|Long|null} [gotHateCount] UserStatsResponse gotHateCount
         * @property {number|Long|null} [sentLikeCount] UserStatsResponse sentLikeCount
         * @property {number|Long|null} [sentHateCount] UserStatsResponse sentHateCount
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a UserStatsResponse.
         * @memberof model
         * @interface IUserStatsResponse
         * @augments model.UserStatsResponse.$Properties
         * @deprecated Use model.UserStatsResponse.$Properties instead.
         */

        /**
         * Shape of a UserStatsResponse.
         * @typedef {model.UserStatsResponse.$Properties} model.UserStatsResponse.$Shape
         */

        /**
         * Constructs a new UserStatsResponse.
         * @memberof model
         * @classdesc Represents a UserStatsResponse.
         * @constructor
         * @param {model.UserStatsResponse.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const UserStatsResponse = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * UserStatsResponse threadCount.
         * @member {number|Long} threadCount
         * @memberof model.UserStatsResponse
         * @instance
         */
        UserStatsResponse.prototype.threadCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserStatsResponse postCount.
         * @member {number|Long} postCount
         * @memberof model.UserStatsResponse
         * @instance
         */
        UserStatsResponse.prototype.postCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserStatsResponse gotLikeCount.
         * @member {number|Long} gotLikeCount
         * @memberof model.UserStatsResponse
         * @instance
         */
        UserStatsResponse.prototype.gotLikeCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserStatsResponse gotHateCount.
         * @member {number|Long} gotHateCount
         * @memberof model.UserStatsResponse
         * @instance
         */
        UserStatsResponse.prototype.gotHateCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserStatsResponse sentLikeCount.
         * @member {number|Long} sentLikeCount
         * @memberof model.UserStatsResponse
         * @instance
         */
        UserStatsResponse.prototype.sentLikeCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * UserStatsResponse sentHateCount.
         * @member {number|Long} sentHateCount
         * @memberof model.UserStatsResponse
         * @instance
         */
        UserStatsResponse.prototype.sentHateCount = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new UserStatsResponse instance using the specified properties.
         * @function create
         * @memberof model.UserStatsResponse
         * @static
         * @param {model.UserStatsResponse.$Properties=} [properties] Properties to set
         * @returns {model.UserStatsResponse} UserStatsResponse instance
         * @type {{
         *   (properties: model.UserStatsResponse.$Shape): model.UserStatsResponse & model.UserStatsResponse.$Shape;
         *   (properties?: model.UserStatsResponse.$Properties): model.UserStatsResponse;
         * }}
         */
        UserStatsResponse.create = function(properties) {
            return new UserStatsResponse(properties);
        };

        /**
         * Encodes the specified UserStatsResponse message. Does not implicitly {@link model.UserStatsResponse.verify|verify} messages.
         * @function encode
         * @memberof model.UserStatsResponse
         * @static
         * @param {model.UserStatsResponse.$Properties} message UserStatsResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserStatsResponse.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.threadCount != null && $Object.hasOwnProperty.call(message, "threadCount") && (typeof message.threadCount === "object" ? message.threadCount.low || message.threadCount.high : message.threadCount !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.threadCount);
            if (message.postCount != null && $Object.hasOwnProperty.call(message, "postCount") && (typeof message.postCount === "object" ? message.postCount.low || message.postCount.high : message.postCount !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.postCount);
            if (message.gotLikeCount != null && $Object.hasOwnProperty.call(message, "gotLikeCount") && (typeof message.gotLikeCount === "object" ? message.gotLikeCount.low || message.gotLikeCount.high : message.gotLikeCount !== 0))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.gotLikeCount);
            if (message.gotHateCount != null && $Object.hasOwnProperty.call(message, "gotHateCount") && (typeof message.gotHateCount === "object" ? message.gotHateCount.low || message.gotHateCount.high : message.gotHateCount !== 0))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.gotHateCount);
            if (message.sentLikeCount != null && $Object.hasOwnProperty.call(message, "sentLikeCount") && (typeof message.sentLikeCount === "object" ? message.sentLikeCount.low || message.sentLikeCount.high : message.sentLikeCount !== 0))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.sentLikeCount);
            if (message.sentHateCount != null && $Object.hasOwnProperty.call(message, "sentHateCount") && (typeof message.sentHateCount === "object" ? message.sentHateCount.low || message.sentHateCount.high : message.sentHateCount !== 0))
                writer.uint32(/* id 6, wireType 0 =*/48).int64(message.sentHateCount);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified UserStatsResponse message, length delimited. Does not implicitly {@link model.UserStatsResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.UserStatsResponse
         * @static
         * @param {model.UserStatsResponse.$Properties} message UserStatsResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserStatsResponse.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a UserStatsResponse message from the specified reader or buffer.
         * @function decode
         * @memberof model.UserStatsResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.UserStatsResponse & model.UserStatsResponse.$Shape} UserStatsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserStatsResponse.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.UserStatsResponse();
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
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.threadCount = value;
                        else
                            delete message.threadCount;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.postCount = value;
                        else
                            delete message.postCount;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.gotLikeCount = value;
                        else
                            delete message.gotLikeCount;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.gotHateCount = value;
                        else
                            delete message.gotHateCount;
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.sentLikeCount = value;
                        else
                            delete message.sentLikeCount;
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.sentHateCount = value;
                        else
                            delete message.sentHateCount;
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
         * Decodes a UserStatsResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.UserStatsResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.UserStatsResponse & model.UserStatsResponse.$Shape} UserStatsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserStatsResponse.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserStatsResponse message.
         * @function verify
         * @memberof model.UserStatsResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserStatsResponse.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.threadCount != null && $Object.hasOwnProperty.call(message, "threadCount"))
                if (!$util.isInteger(message.threadCount) && !(message.threadCount && $util.isInteger(message.threadCount.low) && $util.isInteger(message.threadCount.high)))
                    return "threadCount: integer|Long expected";
            if (message.postCount != null && $Object.hasOwnProperty.call(message, "postCount"))
                if (!$util.isInteger(message.postCount) && !(message.postCount && $util.isInteger(message.postCount.low) && $util.isInteger(message.postCount.high)))
                    return "postCount: integer|Long expected";
            if (message.gotLikeCount != null && $Object.hasOwnProperty.call(message, "gotLikeCount"))
                if (!$util.isInteger(message.gotLikeCount) && !(message.gotLikeCount && $util.isInteger(message.gotLikeCount.low) && $util.isInteger(message.gotLikeCount.high)))
                    return "gotLikeCount: integer|Long expected";
            if (message.gotHateCount != null && $Object.hasOwnProperty.call(message, "gotHateCount"))
                if (!$util.isInteger(message.gotHateCount) && !(message.gotHateCount && $util.isInteger(message.gotHateCount.low) && $util.isInteger(message.gotHateCount.high)))
                    return "gotHateCount: integer|Long expected";
            if (message.sentLikeCount != null && $Object.hasOwnProperty.call(message, "sentLikeCount"))
                if (!$util.isInteger(message.sentLikeCount) && !(message.sentLikeCount && $util.isInteger(message.sentLikeCount.low) && $util.isInteger(message.sentLikeCount.high)))
                    return "sentLikeCount: integer|Long expected";
            if (message.sentHateCount != null && $Object.hasOwnProperty.call(message, "sentHateCount"))
                if (!$util.isInteger(message.sentHateCount) && !(message.sentHateCount && $util.isInteger(message.sentHateCount.low) && $util.isInteger(message.sentHateCount.high)))
                    return "sentHateCount: integer|Long expected";
            return null;
        };

        /**
         * Creates a UserStatsResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.UserStatsResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.UserStatsResponse} UserStatsResponse
         */
        UserStatsResponse.fromObject = function (object, _depth) {
            if (object instanceof $root.model.UserStatsResponse)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.UserStatsResponse: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.UserStatsResponse();
            if (object.threadCount != null)
                if (typeof object.threadCount === "object" ? object.threadCount.low || object.threadCount.high : $Number(object.threadCount) !== 0)
                    if ($util.Long)
                        message.threadCount = $util.Long.fromValue(object.threadCount, false);
                    else if (typeof object.threadCount === "string")
                        message.threadCount = $parseInt(object.threadCount, 10);
                    else if (typeof object.threadCount === "number")
                        message.threadCount = object.threadCount;
                    else if (typeof object.threadCount === "object")
                        message.threadCount = new $util.LongBits(object.threadCount.low >>> 0, object.threadCount.high >>> 0).toNumber();
            if (object.postCount != null)
                if (typeof object.postCount === "object" ? object.postCount.low || object.postCount.high : $Number(object.postCount) !== 0)
                    if ($util.Long)
                        message.postCount = $util.Long.fromValue(object.postCount, false);
                    else if (typeof object.postCount === "string")
                        message.postCount = $parseInt(object.postCount, 10);
                    else if (typeof object.postCount === "number")
                        message.postCount = object.postCount;
                    else if (typeof object.postCount === "object")
                        message.postCount = new $util.LongBits(object.postCount.low >>> 0, object.postCount.high >>> 0).toNumber();
            if (object.gotLikeCount != null)
                if (typeof object.gotLikeCount === "object" ? object.gotLikeCount.low || object.gotLikeCount.high : $Number(object.gotLikeCount) !== 0)
                    if ($util.Long)
                        message.gotLikeCount = $util.Long.fromValue(object.gotLikeCount, false);
                    else if (typeof object.gotLikeCount === "string")
                        message.gotLikeCount = $parseInt(object.gotLikeCount, 10);
                    else if (typeof object.gotLikeCount === "number")
                        message.gotLikeCount = object.gotLikeCount;
                    else if (typeof object.gotLikeCount === "object")
                        message.gotLikeCount = new $util.LongBits(object.gotLikeCount.low >>> 0, object.gotLikeCount.high >>> 0).toNumber();
            if (object.gotHateCount != null)
                if (typeof object.gotHateCount === "object" ? object.gotHateCount.low || object.gotHateCount.high : $Number(object.gotHateCount) !== 0)
                    if ($util.Long)
                        message.gotHateCount = $util.Long.fromValue(object.gotHateCount, false);
                    else if (typeof object.gotHateCount === "string")
                        message.gotHateCount = $parseInt(object.gotHateCount, 10);
                    else if (typeof object.gotHateCount === "number")
                        message.gotHateCount = object.gotHateCount;
                    else if (typeof object.gotHateCount === "object")
                        message.gotHateCount = new $util.LongBits(object.gotHateCount.low >>> 0, object.gotHateCount.high >>> 0).toNumber();
            if (object.sentLikeCount != null)
                if (typeof object.sentLikeCount === "object" ? object.sentLikeCount.low || object.sentLikeCount.high : $Number(object.sentLikeCount) !== 0)
                    if ($util.Long)
                        message.sentLikeCount = $util.Long.fromValue(object.sentLikeCount, false);
                    else if (typeof object.sentLikeCount === "string")
                        message.sentLikeCount = $parseInt(object.sentLikeCount, 10);
                    else if (typeof object.sentLikeCount === "number")
                        message.sentLikeCount = object.sentLikeCount;
                    else if (typeof object.sentLikeCount === "object")
                        message.sentLikeCount = new $util.LongBits(object.sentLikeCount.low >>> 0, object.sentLikeCount.high >>> 0).toNumber();
            if (object.sentHateCount != null)
                if (typeof object.sentHateCount === "object" ? object.sentHateCount.low || object.sentHateCount.high : $Number(object.sentHateCount) !== 0)
                    if ($util.Long)
                        message.sentHateCount = $util.Long.fromValue(object.sentHateCount, false);
                    else if (typeof object.sentHateCount === "string")
                        message.sentHateCount = $parseInt(object.sentHateCount, 10);
                    else if (typeof object.sentHateCount === "number")
                        message.sentHateCount = object.sentHateCount;
                    else if (typeof object.sentHateCount === "object")
                        message.sentHateCount = new $util.LongBits(object.sentHateCount.low >>> 0, object.sentHateCount.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a UserStatsResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.UserStatsResponse
         * @static
         * @param {model.UserStatsResponse} message UserStatsResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UserStatsResponse.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.threadCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.threadCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.postCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.postCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.gotLikeCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.gotLikeCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.gotHateCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.gotHateCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.sentLikeCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.sentLikeCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.sentHateCount = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.sentHateCount = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.threadCount != null && $Object.hasOwnProperty.call(message, "threadCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.threadCount = typeof message.threadCount === "number" ? $BigInt(message.threadCount) : $util.Long.fromBits(message.threadCount.low >>> 0, message.threadCount.high >>> 0, false).toBigInt();
                else if (typeof message.threadCount === "number")
                    object.threadCount = options.longs === $String ? $String(message.threadCount) : message.threadCount;
                else
                    object.threadCount = options.longs === $String ? $util.Long.prototype.toString.call(message.threadCount) : options.longs === $Number ? new $util.LongBits(message.threadCount.low >>> 0, message.threadCount.high >>> 0).toNumber() : message.threadCount;
            if (message.postCount != null && $Object.hasOwnProperty.call(message, "postCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.postCount = typeof message.postCount === "number" ? $BigInt(message.postCount) : $util.Long.fromBits(message.postCount.low >>> 0, message.postCount.high >>> 0, false).toBigInt();
                else if (typeof message.postCount === "number")
                    object.postCount = options.longs === $String ? $String(message.postCount) : message.postCount;
                else
                    object.postCount = options.longs === $String ? $util.Long.prototype.toString.call(message.postCount) : options.longs === $Number ? new $util.LongBits(message.postCount.low >>> 0, message.postCount.high >>> 0).toNumber() : message.postCount;
            if (message.gotLikeCount != null && $Object.hasOwnProperty.call(message, "gotLikeCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.gotLikeCount = typeof message.gotLikeCount === "number" ? $BigInt(message.gotLikeCount) : $util.Long.fromBits(message.gotLikeCount.low >>> 0, message.gotLikeCount.high >>> 0, false).toBigInt();
                else if (typeof message.gotLikeCount === "number")
                    object.gotLikeCount = options.longs === $String ? $String(message.gotLikeCount) : message.gotLikeCount;
                else
                    object.gotLikeCount = options.longs === $String ? $util.Long.prototype.toString.call(message.gotLikeCount) : options.longs === $Number ? new $util.LongBits(message.gotLikeCount.low >>> 0, message.gotLikeCount.high >>> 0).toNumber() : message.gotLikeCount;
            if (message.gotHateCount != null && $Object.hasOwnProperty.call(message, "gotHateCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.gotHateCount = typeof message.gotHateCount === "number" ? $BigInt(message.gotHateCount) : $util.Long.fromBits(message.gotHateCount.low >>> 0, message.gotHateCount.high >>> 0, false).toBigInt();
                else if (typeof message.gotHateCount === "number")
                    object.gotHateCount = options.longs === $String ? $String(message.gotHateCount) : message.gotHateCount;
                else
                    object.gotHateCount = options.longs === $String ? $util.Long.prototype.toString.call(message.gotHateCount) : options.longs === $Number ? new $util.LongBits(message.gotHateCount.low >>> 0, message.gotHateCount.high >>> 0).toNumber() : message.gotHateCount;
            if (message.sentLikeCount != null && $Object.hasOwnProperty.call(message, "sentLikeCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.sentLikeCount = typeof message.sentLikeCount === "number" ? $BigInt(message.sentLikeCount) : $util.Long.fromBits(message.sentLikeCount.low >>> 0, message.sentLikeCount.high >>> 0, false).toBigInt();
                else if (typeof message.sentLikeCount === "number")
                    object.sentLikeCount = options.longs === $String ? $String(message.sentLikeCount) : message.sentLikeCount;
                else
                    object.sentLikeCount = options.longs === $String ? $util.Long.prototype.toString.call(message.sentLikeCount) : options.longs === $Number ? new $util.LongBits(message.sentLikeCount.low >>> 0, message.sentLikeCount.high >>> 0).toNumber() : message.sentLikeCount;
            if (message.sentHateCount != null && $Object.hasOwnProperty.call(message, "sentHateCount"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.sentHateCount = typeof message.sentHateCount === "number" ? $BigInt(message.sentHateCount) : $util.Long.fromBits(message.sentHateCount.low >>> 0, message.sentHateCount.high >>> 0, false).toBigInt();
                else if (typeof message.sentHateCount === "number")
                    object.sentHateCount = options.longs === $String ? $String(message.sentHateCount) : message.sentHateCount;
                else
                    object.sentHateCount = options.longs === $String ? $util.Long.prototype.toString.call(message.sentHateCount) : options.longs === $Number ? new $util.LongBits(message.sentHateCount.low >>> 0, message.sentHateCount.high >>> 0).toNumber() : message.sentHateCount;
            return object;
        };

        /**
         * Converts this UserStatsResponse to JSON.
         * @function toJSON
         * @memberof model.UserStatsResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UserStatsResponse.prototype.toJSON = function() {
            return UserStatsResponse.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for UserStatsResponse
         * @function getTypeUrl
         * @memberof model.UserStatsResponse
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        UserStatsResponse.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.UserStatsResponse";
        };

        return UserStatsResponse;
    })();

    model.User = (function() {

        /**
         * Properties of a User.
         * @typedef {Object} model.User.$Properties
         * @property {model.Model.$Properties|null} [model] User model
         * @property {string|null} [account] User account
         * @property {Array.<model.Identity.$Properties>|null} [identities] User identities
         * @property {model.UserStatus|null} [status] User status
         * @property {model.UserRole|null} [role] User role
         * @property {model.Setting.$Properties|null} [setting] User setting
         * @property {model.UserFish.$Properties|null} [fish] User fish
         * @property {model.UserStat.$Properties|null} [stat] User stat
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a User.
         * @memberof model
         * @interface IUser
         * @augments model.User.$Properties
         * @deprecated Use model.User.$Properties instead.
         */

        /**
         * Shape of a User.
         * @typedef {model.User.$Properties} model.User.$Shape
         */

        /**
         * Constructs a new User.
         * @memberof model
         * @classdesc Represents a User.
         * @constructor
         * @param {model.User.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const User = function (properties) {
            this.identities = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * User model.
         * @member {model.Model.$Properties|null|undefined} model
         * @memberof model.User
         * @instance
         */
        User.prototype.model = null;

        /**
         * User account.
         * @member {string} account
         * @memberof model.User
         * @instance
         */
        User.prototype.account = "";

        /**
         * User identities.
         * @member {Array.<model.Identity.$Properties>} identities
         * @memberof model.User
         * @instance
         */
        User.prototype.identities = $util.emptyArray;

        /**
         * User status.
         * @member {model.UserStatus} status
         * @memberof model.User
         * @instance
         */
        User.prototype.status = 0;

        /**
         * User role.
         * @member {model.UserRole} role
         * @memberof model.User
         * @instance
         */
        User.prototype.role = 0;

        /**
         * User setting.
         * @member {model.Setting.$Properties|null|undefined} setting
         * @memberof model.User
         * @instance
         */
        User.prototype.setting = null;

        /**
         * User fish.
         * @member {model.UserFish.$Properties|null|undefined} fish
         * @memberof model.User
         * @instance
         */
        User.prototype.fish = null;

        /**
         * User stat.
         * @member {model.UserStat.$Properties|null|undefined} stat
         * @memberof model.User
         * @instance
         */
        User.prototype.stat = null;

        /**
         * Creates a new User instance using the specified properties.
         * @function create
         * @memberof model.User
         * @static
         * @param {model.User.$Properties=} [properties] Properties to set
         * @returns {model.User} User instance
         * @type {{
         *   (properties: model.User.$Shape): model.User & model.User.$Shape;
         *   (properties?: model.User.$Properties): model.User;
         * }}
         */
        User.create = function(properties) {
            return new User(properties);
        };

        /**
         * Encodes the specified User message. Does not implicitly {@link model.User.verify|verify} messages.
         * @function encode
         * @memberof model.User
         * @static
         * @param {model.User.$Properties} message User message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        User.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                $root.model.Model.encode(message.model, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.account != null && $Object.hasOwnProperty.call(message, "account") && message.account !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.account);
            if (message.identities != null && message.identities.length)
                for (let i = 0; i < message.identities.length; ++i)
                    $root.model.Identity.encode(message.identities[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
            if (message.status != null && $Object.hasOwnProperty.call(message, "status") && message.status !== 0)
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.status);
            if (message.role != null && $Object.hasOwnProperty.call(message, "role") && message.role !== 0)
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.role);
            if (message.setting != null && $Object.hasOwnProperty.call(message, "setting"))
                $root.model.Setting.encode(message.setting, writer.uint32(/* id 6, wireType 2 =*/50).fork(), _depth + 1).ldelim();
            if (message.fish != null && $Object.hasOwnProperty.call(message, "fish"))
                $root.model.UserFish.encode(message.fish, writer.uint32(/* id 7, wireType 2 =*/58).fork(), _depth + 1).ldelim();
            if (message.stat != null && $Object.hasOwnProperty.call(message, "stat"))
                $root.model.UserStat.encode(message.stat, writer.uint32(/* id 8, wireType 2 =*/66).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified User message, length delimited. Does not implicitly {@link model.User.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.User
         * @static
         * @param {model.User.$Properties} message User message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        User.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a User message from the specified reader or buffer.
         * @function decode
         * @memberof model.User
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.User & model.User.$Shape} User
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        User.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.User();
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
                        message.model = $root.model.Model.decode(reader, reader.uint32(), $undefined, _depth + 1, message.model);
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.account = value;
                        else
                            delete message.account;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if (!(message.identities && message.identities.length))
                            message.identities = [];
                        message.identities.push($root.model.Identity.decode(reader, reader.uint32(), $undefined, _depth + 1));
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.status = value;
                        else
                            delete message.status;
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.role = value;
                        else
                            delete message.role;
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        message.setting = $root.model.Setting.decode(reader, reader.uint32(), $undefined, _depth + 1, message.setting);
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        message.fish = $root.model.UserFish.decode(reader, reader.uint32(), $undefined, _depth + 1, message.fish);
                        continue;
                    }
                case 8: {
                        if (wireType !== 2)
                            break;
                        message.stat = $root.model.UserStat.decode(reader, reader.uint32(), $undefined, _depth + 1, message.stat);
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
         * Decodes a User message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.User
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.User & model.User.$Shape} User
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        User.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a User message.
         * @function verify
         * @memberof model.User
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        User.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.model != null && $Object.hasOwnProperty.call(message, "model")) {
                let error = $root.model.Model.verify(message.model, _depth + 1);
                if (error)
                    return "model." + error;
            }
            if (message.account != null && $Object.hasOwnProperty.call(message, "account"))
                if (!$util.isString(message.account))
                    return "account: string expected";
            if (message.identities != null && $Object.hasOwnProperty.call(message, "identities")) {
                if (!$Array.isArray(message.identities))
                    return "identities: array expected";
                for (let i = 0; i < message.identities.length; ++i) {
                    let error = $root.model.Identity.verify(message.identities[i], _depth + 1);
                    if (error)
                        return "identities." + error;
                }
            }
            if (message.status != null && $Object.hasOwnProperty.call(message, "status"))
                if (typeof message.status !== "number" || (message.status | 0) !== message.status)
                    return "status: enum value expected";
            if (message.role != null && $Object.hasOwnProperty.call(message, "role"))
                if (typeof message.role !== "number" || (message.role | 0) !== message.role)
                    return "role: enum value expected";
            if (message.setting != null && $Object.hasOwnProperty.call(message, "setting")) {
                let error = $root.model.Setting.verify(message.setting, _depth + 1);
                if (error)
                    return "setting." + error;
            }
            if (message.fish != null && $Object.hasOwnProperty.call(message, "fish")) {
                let error = $root.model.UserFish.verify(message.fish, _depth + 1);
                if (error)
                    return "fish." + error;
            }
            if (message.stat != null && $Object.hasOwnProperty.call(message, "stat")) {
                let error = $root.model.UserStat.verify(message.stat, _depth + 1);
                if (error)
                    return "stat." + error;
            }
            return null;
        };

        /**
         * Creates a User message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.User
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.User} User
         */
        User.fromObject = function (object, _depth) {
            if (object instanceof $root.model.User)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.User: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.User();
            if (object.model != null) {
                if (!$util.isObject(object.model))
                    throw $TypeError(".model.User.model: object expected");
                message.model = $root.model.Model.fromObject(object.model, _depth + 1);
            }
            if (object.account != null)
                if (typeof object.account !== "string" || object.account.length)
                    message.account = $String(object.account);
            if (object.identities) {
                if (!$Array.isArray(object.identities))
                    throw $TypeError(".model.User.identities: array expected");
                message.identities = $Array(object.identities.length);
                for (let i = 0; i < object.identities.length; ++i) {
                    if (!$util.isObject(object.identities[i]))
                        throw $TypeError(".model.User.identities: object expected");
                    message.identities[i] = $root.model.Identity.fromObject(object.identities[i], _depth + 1);
                }
            }
            if (object.status !== 0 && (typeof object.status !== "string" || $root.model.UserStatus[object.status] !== 0))
                switch (object.status) {
                case "USERSTATUSNORMAL":
                case 0:
                    message.status = 0;
                    break;
                case "USERSTATUSREADONLY":
                case 1:
                    message.status = 1;
                    break;
                case "USERSTATUSBANNED":
                case 2:
                    message.status = 2;
                    break;
                default:
                    if (typeof object.status === "number" && (object.status | 0) === object.status)
                        message.status = object.status;
                }
            if (object.role !== 0 && (typeof object.role !== "string" || $root.model.UserRole[object.role] !== 0))
                switch (object.role) {
                case "USERROLENORMAL":
                case 0:
                    message.role = 0;
                    break;
                case "USERROLEADMIN":
                case 1:
                    message.role = 1;
                    break;
                case "USERROLESUPERADMIN":
                case 2:
                    message.role = 2;
                    break;
                default:
                    if (typeof object.role === "number" && (object.role | 0) === object.role)
                        message.role = object.role;
                }
            if (object.setting != null) {
                if (!$util.isObject(object.setting))
                    throw $TypeError(".model.User.setting: object expected");
                message.setting = $root.model.Setting.fromObject(object.setting, _depth + 1);
            }
            if (object.fish != null) {
                if (!$util.isObject(object.fish))
                    throw $TypeError(".model.User.fish: object expected");
                message.fish = $root.model.UserFish.fromObject(object.fish, _depth + 1);
            }
            if (object.stat != null) {
                if (!$util.isObject(object.stat))
                    throw $TypeError(".model.User.stat: object expected");
                message.stat = $root.model.UserStat.fromObject(object.stat, _depth + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a User message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.User
         * @static
         * @param {model.User} message User
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        User.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.identities = [];
            if (options.defaults) {
                object.model = null;
                object.account = "";
                object.status = options.enums === $String ? "USERSTATUSNORMAL" : 0;
                object.role = options.enums === $String ? "USERROLENORMAL" : 0;
                object.setting = null;
                object.fish = null;
                object.stat = null;
            }
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                object.model = $root.model.Model.toObject(message.model, options, _depth + 1);
            if (message.account != null && $Object.hasOwnProperty.call(message, "account"))
                object.account = message.account;
            if (message.identities && message.identities.length) {
                object.identities = $Array(message.identities.length);
                for (let j = 0; j < message.identities.length; ++j)
                    object.identities[j] = $root.model.Identity.toObject(message.identities[j], options, _depth + 1);
            }
            if (message.status != null && $Object.hasOwnProperty.call(message, "status"))
                object.status = options.enums === $String ? $root.model.UserStatus[message.status] === $undefined ? message.status : $root.model.UserStatus[message.status] : message.status;
            if (message.role != null && $Object.hasOwnProperty.call(message, "role"))
                object.role = options.enums === $String ? $root.model.UserRole[message.role] === $undefined ? message.role : $root.model.UserRole[message.role] : message.role;
            if (message.setting != null && $Object.hasOwnProperty.call(message, "setting"))
                object.setting = $root.model.Setting.toObject(message.setting, options, _depth + 1);
            if (message.fish != null && $Object.hasOwnProperty.call(message, "fish"))
                object.fish = $root.model.UserFish.toObject(message.fish, options, _depth + 1);
            if (message.stat != null && $Object.hasOwnProperty.call(message, "stat"))
                object.stat = $root.model.UserStat.toObject(message.stat, options, _depth + 1);
            return object;
        };

        /**
         * Converts this User to JSON.
         * @function toJSON
         * @memberof model.User
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        User.prototype.toJSON = function() {
            return User.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for User
         * @function getTypeUrl
         * @memberof model.User
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        User.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.User";
        };

        return User;
    })();

    model.SiteConfig = (function() {

        /**
         * Properties of a SiteConfig.
         * @typedef {Object} model.SiteConfig.$Properties
         * @property {model.Model.$Properties|null} [model] SiteConfig model
         * @property {string|null} [userBgUrl] SiteConfig userBgUrl
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a SiteConfig.
         * @memberof model
         * @interface ISiteConfig
         * @augments model.SiteConfig.$Properties
         * @deprecated Use model.SiteConfig.$Properties instead.
         */

        /**
         * Shape of a SiteConfig.
         * @typedef {model.SiteConfig.$Properties} model.SiteConfig.$Shape
         */

        /**
         * Constructs a new SiteConfig.
         * @memberof model
         * @classdesc Represents a SiteConfig.
         * @constructor
         * @param {model.SiteConfig.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const SiteConfig = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * SiteConfig model.
         * @member {model.Model.$Properties|null|undefined} model
         * @memberof model.SiteConfig
         * @instance
         */
        SiteConfig.prototype.model = null;

        /**
         * SiteConfig userBgUrl.
         * @member {string} userBgUrl
         * @memberof model.SiteConfig
         * @instance
         */
        SiteConfig.prototype.userBgUrl = "";

        /**
         * Creates a new SiteConfig instance using the specified properties.
         * @function create
         * @memberof model.SiteConfig
         * @static
         * @param {model.SiteConfig.$Properties=} [properties] Properties to set
         * @returns {model.SiteConfig} SiteConfig instance
         * @type {{
         *   (properties: model.SiteConfig.$Shape): model.SiteConfig & model.SiteConfig.$Shape;
         *   (properties?: model.SiteConfig.$Properties): model.SiteConfig;
         * }}
         */
        SiteConfig.create = function(properties) {
            return new SiteConfig(properties);
        };

        /**
         * Encodes the specified SiteConfig message. Does not implicitly {@link model.SiteConfig.verify|verify} messages.
         * @function encode
         * @memberof model.SiteConfig
         * @static
         * @param {model.SiteConfig.$Properties} message SiteConfig message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SiteConfig.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                $root.model.Model.encode(message.model, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.userBgUrl != null && $Object.hasOwnProperty.call(message, "userBgUrl") && message.userBgUrl !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.userBgUrl);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified SiteConfig message, length delimited. Does not implicitly {@link model.SiteConfig.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.SiteConfig
         * @static
         * @param {model.SiteConfig.$Properties} message SiteConfig message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SiteConfig.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a SiteConfig message from the specified reader or buffer.
         * @function decode
         * @memberof model.SiteConfig
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.SiteConfig & model.SiteConfig.$Shape} SiteConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SiteConfig.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.SiteConfig();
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
                        message.model = $root.model.Model.decode(reader, reader.uint32(), $undefined, _depth + 1, message.model);
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.userBgUrl = value;
                        else
                            delete message.userBgUrl;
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
         * Decodes a SiteConfig message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.SiteConfig
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.SiteConfig & model.SiteConfig.$Shape} SiteConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SiteConfig.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SiteConfig message.
         * @function verify
         * @memberof model.SiteConfig
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SiteConfig.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.model != null && $Object.hasOwnProperty.call(message, "model")) {
                let error = $root.model.Model.verify(message.model, _depth + 1);
                if (error)
                    return "model." + error;
            }
            if (message.userBgUrl != null && $Object.hasOwnProperty.call(message, "userBgUrl"))
                if (!$util.isString(message.userBgUrl))
                    return "userBgUrl: string expected";
            return null;
        };

        /**
         * Creates a SiteConfig message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.SiteConfig
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.SiteConfig} SiteConfig
         */
        SiteConfig.fromObject = function (object, _depth) {
            if (object instanceof $root.model.SiteConfig)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.SiteConfig: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.SiteConfig();
            if (object.model != null) {
                if (!$util.isObject(object.model))
                    throw $TypeError(".model.SiteConfig.model: object expected");
                message.model = $root.model.Model.fromObject(object.model, _depth + 1);
            }
            if (object.userBgUrl != null)
                if (typeof object.userBgUrl !== "string" || object.userBgUrl.length)
                    message.userBgUrl = $String(object.userBgUrl);
            return message;
        };

        /**
         * Creates a plain object from a SiteConfig message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.SiteConfig
         * @static
         * @param {model.SiteConfig} message SiteConfig
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SiteConfig.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.model = null;
                object.userBgUrl = "";
            }
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                object.model = $root.model.Model.toObject(message.model, options, _depth + 1);
            if (message.userBgUrl != null && $Object.hasOwnProperty.call(message, "userBgUrl"))
                object.userBgUrl = message.userBgUrl;
            return object;
        };

        /**
         * Converts this SiteConfig to JSON.
         * @function toJSON
         * @memberof model.SiteConfig
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SiteConfig.prototype.toJSON = function() {
            return SiteConfig.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for SiteConfig
         * @function getTypeUrl
         * @memberof model.SiteConfig
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        SiteConfig.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.SiteConfig";
        };

        return SiteConfig;
    })();

    model.ThreadsQueryRequest = (function() {

        /**
         * Properties of a ThreadsQueryRequest.
         * @typedef {Object} model.ThreadsQueryRequest.$Properties
         * @property {number|Long|null} [last] ThreadsQueryRequest last
         * @property {number|null} [size] ThreadsQueryRequest size
         * @property {model.Sort|null} [sort] ThreadsQueryRequest sort
         * @property {number|Long|null} [categoryId] ThreadsQueryRequest categoryId
         * @property {Array.<number|Long>|null} [tagIds] ThreadsQueryRequest tagIds
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a ThreadsQueryRequest.
         * @memberof model
         * @interface IThreadsQueryRequest
         * @augments model.ThreadsQueryRequest.$Properties
         * @deprecated Use model.ThreadsQueryRequest.$Properties instead.
         */

        /**
         * Shape of a ThreadsQueryRequest.
         * @typedef {model.ThreadsQueryRequest.$Properties} model.ThreadsQueryRequest.$Shape
         */

        /**
         * Constructs a new ThreadsQueryRequest.
         * @memberof model
         * @classdesc Represents a ThreadsQueryRequest.
         * @constructor
         * @param {model.ThreadsQueryRequest.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ThreadsQueryRequest = function (properties) {
            this.tagIds = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ThreadsQueryRequest last.
         * @member {number|Long} last
         * @memberof model.ThreadsQueryRequest
         * @instance
         */
        ThreadsQueryRequest.prototype.last = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ThreadsQueryRequest size.
         * @member {number} size
         * @memberof model.ThreadsQueryRequest
         * @instance
         */
        ThreadsQueryRequest.prototype.size = 0;

        /**
         * ThreadsQueryRequest sort.
         * @member {model.Sort} sort
         * @memberof model.ThreadsQueryRequest
         * @instance
         */
        ThreadsQueryRequest.prototype.sort = 0;

        /**
         * ThreadsQueryRequest categoryId.
         * @member {number|Long} categoryId
         * @memberof model.ThreadsQueryRequest
         * @instance
         */
        ThreadsQueryRequest.prototype.categoryId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * ThreadsQueryRequest tagIds.
         * @member {Array.<number|Long>} tagIds
         * @memberof model.ThreadsQueryRequest
         * @instance
         */
        ThreadsQueryRequest.prototype.tagIds = $util.emptyArray;

        /**
         * Creates a new ThreadsQueryRequest instance using the specified properties.
         * @function create
         * @memberof model.ThreadsQueryRequest
         * @static
         * @param {model.ThreadsQueryRequest.$Properties=} [properties] Properties to set
         * @returns {model.ThreadsQueryRequest} ThreadsQueryRequest instance
         * @type {{
         *   (properties: model.ThreadsQueryRequest.$Shape): model.ThreadsQueryRequest & model.ThreadsQueryRequest.$Shape;
         *   (properties?: model.ThreadsQueryRequest.$Properties): model.ThreadsQueryRequest;
         * }}
         */
        ThreadsQueryRequest.create = function(properties) {
            return new ThreadsQueryRequest(properties);
        };

        /**
         * Encodes the specified ThreadsQueryRequest message. Does not implicitly {@link model.ThreadsQueryRequest.verify|verify} messages.
         * @function encode
         * @memberof model.ThreadsQueryRequest
         * @static
         * @param {model.ThreadsQueryRequest.$Properties} message ThreadsQueryRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ThreadsQueryRequest.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.last != null && $Object.hasOwnProperty.call(message, "last") && (typeof message.last === "object" ? message.last.low || message.last.high : message.last !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.last);
            if (message.size != null && $Object.hasOwnProperty.call(message, "size") && message.size !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.size);
            if (message.sort != null && $Object.hasOwnProperty.call(message, "sort") && message.sort !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.sort);
            if (message.categoryId != null && $Object.hasOwnProperty.call(message, "categoryId") && (typeof message.categoryId === "object" ? message.categoryId.low || message.categoryId.high : message.categoryId !== 0))
                writer.uint32(/* id 4, wireType 0 =*/32).uint64(message.categoryId);
            if (message.tagIds != null && message.tagIds.length)
                writer.uint32(/* id 5, wireType 2 =*/42).uint64s(message.tagIds);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ThreadsQueryRequest message, length delimited. Does not implicitly {@link model.ThreadsQueryRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.ThreadsQueryRequest
         * @static
         * @param {model.ThreadsQueryRequest.$Properties} message ThreadsQueryRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ThreadsQueryRequest.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a ThreadsQueryRequest message from the specified reader or buffer.
         * @function decode
         * @memberof model.ThreadsQueryRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.ThreadsQueryRequest & model.ThreadsQueryRequest.$Shape} ThreadsQueryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ThreadsQueryRequest.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.ThreadsQueryRequest();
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
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.last = value;
                        else
                            delete message.last;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.size = value;
                        else
                            delete message.size;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.sort = value;
                        else
                            delete message.sort;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.categoryId = value;
                        else
                            delete message.categoryId;
                        continue;
                    }
                case 5: {
                        if (wireType === 2) {
                            if (!(message.tagIds && message.tagIds.length))
                                message.tagIds = [];
                            reader.uint64s(message.tagIds);
                            continue;
                        }
                        if (wireType !== 0)
                            break;
                        if (!(message.tagIds && message.tagIds.length))
                            message.tagIds = [];
                        message.tagIds.push(reader.uint64());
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
         * Decodes a ThreadsQueryRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.ThreadsQueryRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.ThreadsQueryRequest & model.ThreadsQueryRequest.$Shape} ThreadsQueryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ThreadsQueryRequest.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ThreadsQueryRequest message.
         * @function verify
         * @memberof model.ThreadsQueryRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ThreadsQueryRequest.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.last != null && $Object.hasOwnProperty.call(message, "last"))
                if (!$util.isInteger(message.last) && !(message.last && $util.isInteger(message.last.low) && $util.isInteger(message.last.high)))
                    return "last: integer|Long expected";
            if (message.size != null && $Object.hasOwnProperty.call(message, "size"))
                if (!$util.isInteger(message.size))
                    return "size: integer expected";
            if (message.sort != null && $Object.hasOwnProperty.call(message, "sort"))
                if (typeof message.sort !== "number" || (message.sort | 0) !== message.sort)
                    return "sort: enum value expected";
            if (message.categoryId != null && $Object.hasOwnProperty.call(message, "categoryId"))
                if (!$util.isInteger(message.categoryId) && !(message.categoryId && $util.isInteger(message.categoryId.low) && $util.isInteger(message.categoryId.high)))
                    return "categoryId: integer|Long expected";
            if (message.tagIds != null && $Object.hasOwnProperty.call(message, "tagIds")) {
                if (!$Array.isArray(message.tagIds))
                    return "tagIds: array expected";
                for (let i = 0; i < message.tagIds.length; ++i)
                    if (!$util.isInteger(message.tagIds[i]) && !(message.tagIds[i] && $util.isInteger(message.tagIds[i].low) && $util.isInteger(message.tagIds[i].high)))
                        return "tagIds: integer|Long[] expected";
            }
            return null;
        };

        /**
         * Creates a ThreadsQueryRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.ThreadsQueryRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.ThreadsQueryRequest} ThreadsQueryRequest
         */
        ThreadsQueryRequest.fromObject = function (object, _depth) {
            if (object instanceof $root.model.ThreadsQueryRequest)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.ThreadsQueryRequest: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.ThreadsQueryRequest();
            if (object.last != null)
                if (typeof object.last === "object" ? object.last.low || object.last.high : $Number(object.last) !== 0)
                    if ($util.Long)
                        message.last = $util.Long.fromValue(object.last, false);
                    else if (typeof object.last === "string")
                        message.last = $parseInt(object.last, 10);
                    else if (typeof object.last === "number")
                        message.last = object.last;
                    else if (typeof object.last === "object")
                        message.last = new $util.LongBits(object.last.low >>> 0, object.last.high >>> 0).toNumber();
            if (object.size != null)
                if ($Number(object.size) !== 0)
                    message.size = object.size >>> 0;
            if (object.sort !== 0 && (typeof object.sort !== "string" || $root.model.Sort[object.sort] !== 0))
                switch (object.sort) {
                case "SORTASC":
                case 0:
                    message.sort = 0;
                    break;
                case "SORTDESC":
                case 1:
                    message.sort = 1;
                    break;
                case "SORTPOPULAR":
                case 2:
                    message.sort = 2;
                    break;
                default:
                    if (typeof object.sort === "number" && (object.sort | 0) === object.sort)
                        message.sort = object.sort;
                }
            if (object.categoryId != null)
                if (typeof object.categoryId === "object" ? object.categoryId.low || object.categoryId.high : $Number(object.categoryId) !== 0)
                    if ($util.Long)
                        message.categoryId = $util.Long.fromValue(object.categoryId, true);
                    else if (typeof object.categoryId === "string")
                        message.categoryId = $parseInt(object.categoryId, 10);
                    else if (typeof object.categoryId === "number")
                        message.categoryId = object.categoryId;
                    else if (typeof object.categoryId === "object")
                        message.categoryId = new $util.LongBits(object.categoryId.low >>> 0, object.categoryId.high >>> 0).toNumber(true);
            if (object.tagIds) {
                if (!$Array.isArray(object.tagIds))
                    throw $TypeError(".model.ThreadsQueryRequest.tagIds: array expected");
                message.tagIds = $Array(object.tagIds.length);
                for (let i = 0; i < object.tagIds.length; ++i)
                    if ($util.Long)
                        message.tagIds[i] = $util.Long.fromValue(object.tagIds[i], true);
                    else if (typeof object.tagIds[i] === "string")
                        message.tagIds[i] = $parseInt(object.tagIds[i], 10);
                    else if (typeof object.tagIds[i] === "number")
                        message.tagIds[i] = object.tagIds[i];
                    else if (typeof object.tagIds[i] === "object")
                        message.tagIds[i] = new $util.LongBits(object.tagIds[i].low >>> 0, object.tagIds[i].high >>> 0).toNumber(true);
            }
            return message;
        };

        /**
         * Creates a plain object from a ThreadsQueryRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.ThreadsQueryRequest
         * @static
         * @param {model.ThreadsQueryRequest} message ThreadsQueryRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ThreadsQueryRequest.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.tagIds = [];
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.last = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.last = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.size = 0;
                object.sort = options.enums === $String ? "SORTASC" : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.categoryId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.categoryId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.last != null && $Object.hasOwnProperty.call(message, "last"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.last = typeof message.last === "number" ? $BigInt(message.last) : $util.Long.fromBits(message.last.low >>> 0, message.last.high >>> 0, false).toBigInt();
                else if (typeof message.last === "number")
                    object.last = options.longs === $String ? $String(message.last) : message.last;
                else
                    object.last = options.longs === $String ? $util.Long.prototype.toString.call(message.last) : options.longs === $Number ? new $util.LongBits(message.last.low >>> 0, message.last.high >>> 0).toNumber() : message.last;
            if (message.size != null && $Object.hasOwnProperty.call(message, "size"))
                object.size = message.size;
            if (message.sort != null && $Object.hasOwnProperty.call(message, "sort"))
                object.sort = options.enums === $String ? $root.model.Sort[message.sort] === $undefined ? message.sort : $root.model.Sort[message.sort] : message.sort;
            if (message.categoryId != null && $Object.hasOwnProperty.call(message, "categoryId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.categoryId = typeof message.categoryId === "number" ? $BigInt(message.categoryId) : $util.Long.fromBits(message.categoryId.low >>> 0, message.categoryId.high >>> 0, true).toBigInt();
                else if (typeof message.categoryId === "number")
                    object.categoryId = options.longs === $String ? $String(message.categoryId) : message.categoryId;
                else
                    object.categoryId = options.longs === $String ? $util.Long.prototype.toString.call(message.categoryId) : options.longs === $Number ? new $util.LongBits(message.categoryId.low >>> 0, message.categoryId.high >>> 0).toNumber(true) : message.categoryId;
            if (message.tagIds && message.tagIds.length) {
                object.tagIds = $Array(message.tagIds.length);
                for (let j = 0; j < message.tagIds.length; ++j)
                    if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                        object.tagIds[j] = typeof message.tagIds[j] === "number" ? $BigInt(message.tagIds[j]) : $util.Long.fromBits(message.tagIds[j].low >>> 0, message.tagIds[j].high >>> 0, true).toBigInt();
                    else if (typeof message.tagIds[j] === "number")
                        object.tagIds[j] = options.longs === $String ? $String(message.tagIds[j]) : message.tagIds[j];
                    else
                        object.tagIds[j] = options.longs === $String ? $util.Long.prototype.toString.call(message.tagIds[j]) : options.longs === $Number ? new $util.LongBits(message.tagIds[j].low >>> 0, message.tagIds[j].high >>> 0).toNumber(true) : message.tagIds[j];
            }
            return object;
        };

        /**
         * Converts this ThreadsQueryRequest to JSON.
         * @function toJSON
         * @memberof model.ThreadsQueryRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ThreadsQueryRequest.prototype.toJSON = function() {
            return ThreadsQueryRequest.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ThreadsQueryRequest
         * @function getTypeUrl
         * @memberof model.ThreadsQueryRequest
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ThreadsQueryRequest.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.ThreadsQueryRequest";
        };

        return ThreadsQueryRequest;
    })();

    model.PostsQueryRequest = (function() {

        /**
         * Properties of a PostsQueryRequest.
         * @typedef {Object} model.PostsQueryRequest.$Properties
         * @property {number|Long|null} [threadId] PostsQueryRequest threadId
         * @property {number|Long|null} [last] PostsQueryRequest last
         * @property {number|Long|null} [top] PostsQueryRequest top
         * @property {number|null} [size] PostsQueryRequest size
         * @property {model.Sort|null} [sort] PostsQueryRequest sort
         * @property {boolean|null} [onlyAuthor] PostsQueryRequest onlyAuthor
         * @property {boolean|null} [shouldStatistic] PostsQueryRequest shouldStatistic
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PostsQueryRequest.
         * @memberof model
         * @interface IPostsQueryRequest
         * @augments model.PostsQueryRequest.$Properties
         * @deprecated Use model.PostsQueryRequest.$Properties instead.
         */

        /**
         * Shape of a PostsQueryRequest.
         * @typedef {model.PostsQueryRequest.$Properties} model.PostsQueryRequest.$Shape
         */

        /**
         * Constructs a new PostsQueryRequest.
         * @memberof model
         * @classdesc Represents a PostsQueryRequest.
         * @constructor
         * @param {model.PostsQueryRequest.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const PostsQueryRequest = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PostsQueryRequest threadId.
         * @member {number|Long} threadId
         * @memberof model.PostsQueryRequest
         * @instance
         */
        PostsQueryRequest.prototype.threadId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * PostsQueryRequest last.
         * @member {number|Long} last
         * @memberof model.PostsQueryRequest
         * @instance
         */
        PostsQueryRequest.prototype.last = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * PostsQueryRequest top.
         * @member {number|Long} top
         * @memberof model.PostsQueryRequest
         * @instance
         */
        PostsQueryRequest.prototype.top = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * PostsQueryRequest size.
         * @member {number} size
         * @memberof model.PostsQueryRequest
         * @instance
         */
        PostsQueryRequest.prototype.size = 0;

        /**
         * PostsQueryRequest sort.
         * @member {model.Sort} sort
         * @memberof model.PostsQueryRequest
         * @instance
         */
        PostsQueryRequest.prototype.sort = 0;

        /**
         * PostsQueryRequest onlyAuthor.
         * @member {boolean} onlyAuthor
         * @memberof model.PostsQueryRequest
         * @instance
         */
        PostsQueryRequest.prototype.onlyAuthor = false;

        /**
         * PostsQueryRequest shouldStatistic.
         * @member {boolean} shouldStatistic
         * @memberof model.PostsQueryRequest
         * @instance
         */
        PostsQueryRequest.prototype.shouldStatistic = false;

        /**
         * Creates a new PostsQueryRequest instance using the specified properties.
         * @function create
         * @memberof model.PostsQueryRequest
         * @static
         * @param {model.PostsQueryRequest.$Properties=} [properties] Properties to set
         * @returns {model.PostsQueryRequest} PostsQueryRequest instance
         * @type {{
         *   (properties: model.PostsQueryRequest.$Shape): model.PostsQueryRequest & model.PostsQueryRequest.$Shape;
         *   (properties?: model.PostsQueryRequest.$Properties): model.PostsQueryRequest;
         * }}
         */
        PostsQueryRequest.create = function(properties) {
            return new PostsQueryRequest(properties);
        };

        /**
         * Encodes the specified PostsQueryRequest message. Does not implicitly {@link model.PostsQueryRequest.verify|verify} messages.
         * @function encode
         * @memberof model.PostsQueryRequest
         * @static
         * @param {model.PostsQueryRequest.$Properties} message PostsQueryRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PostsQueryRequest.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.threadId != null && $Object.hasOwnProperty.call(message, "threadId") && (typeof message.threadId === "object" ? message.threadId.low || message.threadId.high : message.threadId !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.threadId);
            if (message.last != null && $Object.hasOwnProperty.call(message, "last") && (typeof message.last === "object" ? message.last.low || message.last.high : message.last !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.last);
            if (message.top != null && $Object.hasOwnProperty.call(message, "top") && (typeof message.top === "object" ? message.top.low || message.top.high : message.top !== 0))
                writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.top);
            if (message.size != null && $Object.hasOwnProperty.call(message, "size") && message.size !== 0)
                writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.size);
            if (message.sort != null && $Object.hasOwnProperty.call(message, "sort") && message.sort !== 0)
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.sort);
            if (message.onlyAuthor != null && $Object.hasOwnProperty.call(message, "onlyAuthor") && message.onlyAuthor !== false)
                writer.uint32(/* id 6, wireType 0 =*/48).bool(message.onlyAuthor);
            if (message.shouldStatistic != null && $Object.hasOwnProperty.call(message, "shouldStatistic") && message.shouldStatistic !== false)
                writer.uint32(/* id 7, wireType 0 =*/56).bool(message.shouldStatistic);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PostsQueryRequest message, length delimited. Does not implicitly {@link model.PostsQueryRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.PostsQueryRequest
         * @static
         * @param {model.PostsQueryRequest.$Properties} message PostsQueryRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PostsQueryRequest.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PostsQueryRequest message from the specified reader or buffer.
         * @function decode
         * @memberof model.PostsQueryRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.PostsQueryRequest & model.PostsQueryRequest.$Shape} PostsQueryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PostsQueryRequest.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.PostsQueryRequest();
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
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.threadId = value;
                        else
                            delete message.threadId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.last = value;
                        else
                            delete message.last;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.top = value;
                        else
                            delete message.top;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.size = value;
                        else
                            delete message.size;
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.sort = value;
                        else
                            delete message.sort;
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.onlyAuthor = value;
                        else
                            delete message.onlyAuthor;
                        continue;
                    }
                case 7: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.shouldStatistic = value;
                        else
                            delete message.shouldStatistic;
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
         * Decodes a PostsQueryRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.PostsQueryRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.PostsQueryRequest & model.PostsQueryRequest.$Shape} PostsQueryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PostsQueryRequest.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PostsQueryRequest message.
         * @function verify
         * @memberof model.PostsQueryRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PostsQueryRequest.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.threadId != null && $Object.hasOwnProperty.call(message, "threadId"))
                if (!$util.isInteger(message.threadId) && !(message.threadId && $util.isInteger(message.threadId.low) && $util.isInteger(message.threadId.high)))
                    return "threadId: integer|Long expected";
            if (message.last != null && $Object.hasOwnProperty.call(message, "last"))
                if (!$util.isInteger(message.last) && !(message.last && $util.isInteger(message.last.low) && $util.isInteger(message.last.high)))
                    return "last: integer|Long expected";
            if (message.top != null && $Object.hasOwnProperty.call(message, "top"))
                if (!$util.isInteger(message.top) && !(message.top && $util.isInteger(message.top.low) && $util.isInteger(message.top.high)))
                    return "top: integer|Long expected";
            if (message.size != null && $Object.hasOwnProperty.call(message, "size"))
                if (!$util.isInteger(message.size))
                    return "size: integer expected";
            if (message.sort != null && $Object.hasOwnProperty.call(message, "sort"))
                if (typeof message.sort !== "number" || (message.sort | 0) !== message.sort)
                    return "sort: enum value expected";
            if (message.onlyAuthor != null && $Object.hasOwnProperty.call(message, "onlyAuthor"))
                if (typeof message.onlyAuthor !== "boolean")
                    return "onlyAuthor: boolean expected";
            if (message.shouldStatistic != null && $Object.hasOwnProperty.call(message, "shouldStatistic"))
                if (typeof message.shouldStatistic !== "boolean")
                    return "shouldStatistic: boolean expected";
            return null;
        };

        /**
         * Creates a PostsQueryRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.PostsQueryRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.PostsQueryRequest} PostsQueryRequest
         */
        PostsQueryRequest.fromObject = function (object, _depth) {
            if (object instanceof $root.model.PostsQueryRequest)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.PostsQueryRequest: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.PostsQueryRequest();
            if (object.threadId != null)
                if (typeof object.threadId === "object" ? object.threadId.low || object.threadId.high : $Number(object.threadId) !== 0)
                    if ($util.Long)
                        message.threadId = $util.Long.fromValue(object.threadId, true);
                    else if (typeof object.threadId === "string")
                        message.threadId = $parseInt(object.threadId, 10);
                    else if (typeof object.threadId === "number")
                        message.threadId = object.threadId;
                    else if (typeof object.threadId === "object")
                        message.threadId = new $util.LongBits(object.threadId.low >>> 0, object.threadId.high >>> 0).toNumber(true);
            if (object.last != null)
                if (typeof object.last === "object" ? object.last.low || object.last.high : $Number(object.last) !== 0)
                    if ($util.Long)
                        message.last = $util.Long.fromValue(object.last, true);
                    else if (typeof object.last === "string")
                        message.last = $parseInt(object.last, 10);
                    else if (typeof object.last === "number")
                        message.last = object.last;
                    else if (typeof object.last === "object")
                        message.last = new $util.LongBits(object.last.low >>> 0, object.last.high >>> 0).toNumber(true);
            if (object.top != null)
                if (typeof object.top === "object" ? object.top.low || object.top.high : $Number(object.top) !== 0)
                    if ($util.Long)
                        message.top = $util.Long.fromValue(object.top, true);
                    else if (typeof object.top === "string")
                        message.top = $parseInt(object.top, 10);
                    else if (typeof object.top === "number")
                        message.top = object.top;
                    else if (typeof object.top === "object")
                        message.top = new $util.LongBits(object.top.low >>> 0, object.top.high >>> 0).toNumber(true);
            if (object.size != null)
                if ($Number(object.size) !== 0)
                    message.size = object.size >>> 0;
            if (object.sort !== 0 && (typeof object.sort !== "string" || $root.model.Sort[object.sort] !== 0))
                switch (object.sort) {
                case "SORTASC":
                case 0:
                    message.sort = 0;
                    break;
                case "SORTDESC":
                case 1:
                    message.sort = 1;
                    break;
                case "SORTPOPULAR":
                case 2:
                    message.sort = 2;
                    break;
                default:
                    if (typeof object.sort === "number" && (object.sort | 0) === object.sort)
                        message.sort = object.sort;
                }
            if (object.onlyAuthor != null)
                if (object.onlyAuthor)
                    message.onlyAuthor = $Boolean(object.onlyAuthor);
            if (object.shouldStatistic != null)
                if (object.shouldStatistic)
                    message.shouldStatistic = $Boolean(object.shouldStatistic);
            return message;
        };

        /**
         * Creates a plain object from a PostsQueryRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.PostsQueryRequest
         * @static
         * @param {model.PostsQueryRequest} message PostsQueryRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PostsQueryRequest.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.threadId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.threadId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.last = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.last = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.top = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.top = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.size = 0;
                object.sort = options.enums === $String ? "SORTASC" : 0;
                object.onlyAuthor = false;
                object.shouldStatistic = false;
            }
            if (message.threadId != null && $Object.hasOwnProperty.call(message, "threadId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.threadId = typeof message.threadId === "number" ? $BigInt(message.threadId) : $util.Long.fromBits(message.threadId.low >>> 0, message.threadId.high >>> 0, true).toBigInt();
                else if (typeof message.threadId === "number")
                    object.threadId = options.longs === $String ? $String(message.threadId) : message.threadId;
                else
                    object.threadId = options.longs === $String ? $util.Long.prototype.toString.call(message.threadId) : options.longs === $Number ? new $util.LongBits(message.threadId.low >>> 0, message.threadId.high >>> 0).toNumber(true) : message.threadId;
            if (message.last != null && $Object.hasOwnProperty.call(message, "last"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.last = typeof message.last === "number" ? $BigInt(message.last) : $util.Long.fromBits(message.last.low >>> 0, message.last.high >>> 0, true).toBigInt();
                else if (typeof message.last === "number")
                    object.last = options.longs === $String ? $String(message.last) : message.last;
                else
                    object.last = options.longs === $String ? $util.Long.prototype.toString.call(message.last) : options.longs === $Number ? new $util.LongBits(message.last.low >>> 0, message.last.high >>> 0).toNumber(true) : message.last;
            if (message.top != null && $Object.hasOwnProperty.call(message, "top"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.top = typeof message.top === "number" ? $BigInt(message.top) : $util.Long.fromBits(message.top.low >>> 0, message.top.high >>> 0, true).toBigInt();
                else if (typeof message.top === "number")
                    object.top = options.longs === $String ? $String(message.top) : message.top;
                else
                    object.top = options.longs === $String ? $util.Long.prototype.toString.call(message.top) : options.longs === $Number ? new $util.LongBits(message.top.low >>> 0, message.top.high >>> 0).toNumber(true) : message.top;
            if (message.size != null && $Object.hasOwnProperty.call(message, "size"))
                object.size = message.size;
            if (message.sort != null && $Object.hasOwnProperty.call(message, "sort"))
                object.sort = options.enums === $String ? $root.model.Sort[message.sort] === $undefined ? message.sort : $root.model.Sort[message.sort] : message.sort;
            if (message.onlyAuthor != null && $Object.hasOwnProperty.call(message, "onlyAuthor"))
                object.onlyAuthor = message.onlyAuthor;
            if (message.shouldStatistic != null && $Object.hasOwnProperty.call(message, "shouldStatistic"))
                object.shouldStatistic = message.shouldStatistic;
            return object;
        };

        /**
         * Converts this PostsQueryRequest to JSON.
         * @function toJSON
         * @memberof model.PostsQueryRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PostsQueryRequest.prototype.toJSON = function() {
            return PostsQueryRequest.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PostsQueryRequest
         * @function getTypeUrl
         * @memberof model.PostsQueryRequest
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PostsQueryRequest.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.PostsQueryRequest";
        };

        return PostsQueryRequest;
    })();

    model.PostsQueryRequestEx = (function() {

        /**
         * Properties of a PostsQueryRequestEx.
         * @typedef {Object} model.PostsQueryRequestEx.$Properties
         * @property {number|Long|null} [threadId] PostsQueryRequestEx threadId
         * @property {number|Long|null} [last] PostsQueryRequestEx last
         * @property {number|Long|null} [top] PostsQueryRequestEx top
         * @property {number|null} [size] PostsQueryRequestEx size
         * @property {model.Sort|null} [sort] PostsQueryRequestEx sort
         * @property {boolean|null} [onlyAuthor] PostsQueryRequestEx onlyAuthor
         * @property {model.LoadDirection|null} [direction] PostsQueryRequestEx direction
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PostsQueryRequestEx.
         * @memberof model
         * @interface IPostsQueryRequestEx
         * @augments model.PostsQueryRequestEx.$Properties
         * @deprecated Use model.PostsQueryRequestEx.$Properties instead.
         */

        /**
         * Shape of a PostsQueryRequestEx.
         * @typedef {model.PostsQueryRequestEx.$Properties} model.PostsQueryRequestEx.$Shape
         */

        /**
         * Constructs a new PostsQueryRequestEx.
         * @memberof model
         * @classdesc Represents a PostsQueryRequestEx.
         * @constructor
         * @param {model.PostsQueryRequestEx.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const PostsQueryRequestEx = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PostsQueryRequestEx threadId.
         * @member {number|Long} threadId
         * @memberof model.PostsQueryRequestEx
         * @instance
         */
        PostsQueryRequestEx.prototype.threadId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * PostsQueryRequestEx last.
         * @member {number|Long} last
         * @memberof model.PostsQueryRequestEx
         * @instance
         */
        PostsQueryRequestEx.prototype.last = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * PostsQueryRequestEx top.
         * @member {number|Long} top
         * @memberof model.PostsQueryRequestEx
         * @instance
         */
        PostsQueryRequestEx.prototype.top = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * PostsQueryRequestEx size.
         * @member {number} size
         * @memberof model.PostsQueryRequestEx
         * @instance
         */
        PostsQueryRequestEx.prototype.size = 0;

        /**
         * PostsQueryRequestEx sort.
         * @member {model.Sort} sort
         * @memberof model.PostsQueryRequestEx
         * @instance
         */
        PostsQueryRequestEx.prototype.sort = 0;

        /**
         * PostsQueryRequestEx onlyAuthor.
         * @member {boolean} onlyAuthor
         * @memberof model.PostsQueryRequestEx
         * @instance
         */
        PostsQueryRequestEx.prototype.onlyAuthor = false;

        /**
         * PostsQueryRequestEx direction.
         * @member {model.LoadDirection} direction
         * @memberof model.PostsQueryRequestEx
         * @instance
         */
        PostsQueryRequestEx.prototype.direction = 0;

        /**
         * Creates a new PostsQueryRequestEx instance using the specified properties.
         * @function create
         * @memberof model.PostsQueryRequestEx
         * @static
         * @param {model.PostsQueryRequestEx.$Properties=} [properties] Properties to set
         * @returns {model.PostsQueryRequestEx} PostsQueryRequestEx instance
         * @type {{
         *   (properties: model.PostsQueryRequestEx.$Shape): model.PostsQueryRequestEx & model.PostsQueryRequestEx.$Shape;
         *   (properties?: model.PostsQueryRequestEx.$Properties): model.PostsQueryRequestEx;
         * }}
         */
        PostsQueryRequestEx.create = function(properties) {
            return new PostsQueryRequestEx(properties);
        };

        /**
         * Encodes the specified PostsQueryRequestEx message. Does not implicitly {@link model.PostsQueryRequestEx.verify|verify} messages.
         * @function encode
         * @memberof model.PostsQueryRequestEx
         * @static
         * @param {model.PostsQueryRequestEx.$Properties} message PostsQueryRequestEx message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PostsQueryRequestEx.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.threadId != null && $Object.hasOwnProperty.call(message, "threadId") && (typeof message.threadId === "object" ? message.threadId.low || message.threadId.high : message.threadId !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.threadId);
            if (message.last != null && $Object.hasOwnProperty.call(message, "last") && (typeof message.last === "object" ? message.last.low || message.last.high : message.last !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.last);
            if (message.top != null && $Object.hasOwnProperty.call(message, "top") && (typeof message.top === "object" ? message.top.low || message.top.high : message.top !== 0))
                writer.uint32(/* id 3, wireType 0 =*/24).uint64(message.top);
            if (message.size != null && $Object.hasOwnProperty.call(message, "size") && message.size !== 0)
                writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.size);
            if (message.sort != null && $Object.hasOwnProperty.call(message, "sort") && message.sort !== 0)
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.sort);
            if (message.onlyAuthor != null && $Object.hasOwnProperty.call(message, "onlyAuthor") && message.onlyAuthor !== false)
                writer.uint32(/* id 6, wireType 0 =*/48).bool(message.onlyAuthor);
            if (message.direction != null && $Object.hasOwnProperty.call(message, "direction") && message.direction !== 0)
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.direction);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PostsQueryRequestEx message, length delimited. Does not implicitly {@link model.PostsQueryRequestEx.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.PostsQueryRequestEx
         * @static
         * @param {model.PostsQueryRequestEx.$Properties} message PostsQueryRequestEx message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PostsQueryRequestEx.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PostsQueryRequestEx message from the specified reader or buffer.
         * @function decode
         * @memberof model.PostsQueryRequestEx
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.PostsQueryRequestEx & model.PostsQueryRequestEx.$Shape} PostsQueryRequestEx
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PostsQueryRequestEx.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.PostsQueryRequestEx();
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
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.threadId = value;
                        else
                            delete message.threadId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.last = value;
                        else
                            delete message.last;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.top = value;
                        else
                            delete message.top;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.size = value;
                        else
                            delete message.size;
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.sort = value;
                        else
                            delete message.sort;
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.onlyAuthor = value;
                        else
                            delete message.onlyAuthor;
                        continue;
                    }
                case 7: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.direction = value;
                        else
                            delete message.direction;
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
         * Decodes a PostsQueryRequestEx message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.PostsQueryRequestEx
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.PostsQueryRequestEx & model.PostsQueryRequestEx.$Shape} PostsQueryRequestEx
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PostsQueryRequestEx.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PostsQueryRequestEx message.
         * @function verify
         * @memberof model.PostsQueryRequestEx
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PostsQueryRequestEx.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.threadId != null && $Object.hasOwnProperty.call(message, "threadId"))
                if (!$util.isInteger(message.threadId) && !(message.threadId && $util.isInteger(message.threadId.low) && $util.isInteger(message.threadId.high)))
                    return "threadId: integer|Long expected";
            if (message.last != null && $Object.hasOwnProperty.call(message, "last"))
                if (!$util.isInteger(message.last) && !(message.last && $util.isInteger(message.last.low) && $util.isInteger(message.last.high)))
                    return "last: integer|Long expected";
            if (message.top != null && $Object.hasOwnProperty.call(message, "top"))
                if (!$util.isInteger(message.top) && !(message.top && $util.isInteger(message.top.low) && $util.isInteger(message.top.high)))
                    return "top: integer|Long expected";
            if (message.size != null && $Object.hasOwnProperty.call(message, "size"))
                if (!$util.isInteger(message.size))
                    return "size: integer expected";
            if (message.sort != null && $Object.hasOwnProperty.call(message, "sort"))
                if (typeof message.sort !== "number" || (message.sort | 0) !== message.sort)
                    return "sort: enum value expected";
            if (message.onlyAuthor != null && $Object.hasOwnProperty.call(message, "onlyAuthor"))
                if (typeof message.onlyAuthor !== "boolean")
                    return "onlyAuthor: boolean expected";
            if (message.direction != null && $Object.hasOwnProperty.call(message, "direction"))
                if (typeof message.direction !== "number" || (message.direction | 0) !== message.direction)
                    return "direction: enum value expected";
            return null;
        };

        /**
         * Creates a PostsQueryRequestEx message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.PostsQueryRequestEx
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.PostsQueryRequestEx} PostsQueryRequestEx
         */
        PostsQueryRequestEx.fromObject = function (object, _depth) {
            if (object instanceof $root.model.PostsQueryRequestEx)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.PostsQueryRequestEx: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.PostsQueryRequestEx();
            if (object.threadId != null)
                if (typeof object.threadId === "object" ? object.threadId.low || object.threadId.high : $Number(object.threadId) !== 0)
                    if ($util.Long)
                        message.threadId = $util.Long.fromValue(object.threadId, true);
                    else if (typeof object.threadId === "string")
                        message.threadId = $parseInt(object.threadId, 10);
                    else if (typeof object.threadId === "number")
                        message.threadId = object.threadId;
                    else if (typeof object.threadId === "object")
                        message.threadId = new $util.LongBits(object.threadId.low >>> 0, object.threadId.high >>> 0).toNumber(true);
            if (object.last != null)
                if (typeof object.last === "object" ? object.last.low || object.last.high : $Number(object.last) !== 0)
                    if ($util.Long)
                        message.last = $util.Long.fromValue(object.last, true);
                    else if (typeof object.last === "string")
                        message.last = $parseInt(object.last, 10);
                    else if (typeof object.last === "number")
                        message.last = object.last;
                    else if (typeof object.last === "object")
                        message.last = new $util.LongBits(object.last.low >>> 0, object.last.high >>> 0).toNumber(true);
            if (object.top != null)
                if (typeof object.top === "object" ? object.top.low || object.top.high : $Number(object.top) !== 0)
                    if ($util.Long)
                        message.top = $util.Long.fromValue(object.top, true);
                    else if (typeof object.top === "string")
                        message.top = $parseInt(object.top, 10);
                    else if (typeof object.top === "number")
                        message.top = object.top;
                    else if (typeof object.top === "object")
                        message.top = new $util.LongBits(object.top.low >>> 0, object.top.high >>> 0).toNumber(true);
            if (object.size != null)
                if ($Number(object.size) !== 0)
                    message.size = object.size >>> 0;
            if (object.sort !== 0 && (typeof object.sort !== "string" || $root.model.Sort[object.sort] !== 0))
                switch (object.sort) {
                case "SORTASC":
                case 0:
                    message.sort = 0;
                    break;
                case "SORTDESC":
                case 1:
                    message.sort = 1;
                    break;
                case "SORTPOPULAR":
                case 2:
                    message.sort = 2;
                    break;
                default:
                    if (typeof object.sort === "number" && (object.sort | 0) === object.sort)
                        message.sort = object.sort;
                }
            if (object.onlyAuthor != null)
                if (object.onlyAuthor)
                    message.onlyAuthor = $Boolean(object.onlyAuthor);
            if (object.direction !== 0 && (typeof object.direction !== "string" || $root.model.LoadDirection[object.direction] !== 0))
                switch (object.direction) {
                case "LOADDIRECTIONDOWN":
                case 0:
                    message.direction = 0;
                    break;
                case "LOADDIRECTIONUP":
                case 1:
                    message.direction = 1;
                    break;
                default:
                    if (typeof object.direction === "number" && (object.direction | 0) === object.direction)
                        message.direction = object.direction;
                }
            return message;
        };

        /**
         * Creates a plain object from a PostsQueryRequestEx message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.PostsQueryRequestEx
         * @static
         * @param {model.PostsQueryRequestEx} message PostsQueryRequestEx
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PostsQueryRequestEx.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.threadId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.threadId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.last = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.last = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.top = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.top = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.size = 0;
                object.sort = options.enums === $String ? "SORTASC" : 0;
                object.onlyAuthor = false;
                object.direction = options.enums === $String ? "LOADDIRECTIONDOWN" : 0;
            }
            if (message.threadId != null && $Object.hasOwnProperty.call(message, "threadId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.threadId = typeof message.threadId === "number" ? $BigInt(message.threadId) : $util.Long.fromBits(message.threadId.low >>> 0, message.threadId.high >>> 0, true).toBigInt();
                else if (typeof message.threadId === "number")
                    object.threadId = options.longs === $String ? $String(message.threadId) : message.threadId;
                else
                    object.threadId = options.longs === $String ? $util.Long.prototype.toString.call(message.threadId) : options.longs === $Number ? new $util.LongBits(message.threadId.low >>> 0, message.threadId.high >>> 0).toNumber(true) : message.threadId;
            if (message.last != null && $Object.hasOwnProperty.call(message, "last"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.last = typeof message.last === "number" ? $BigInt(message.last) : $util.Long.fromBits(message.last.low >>> 0, message.last.high >>> 0, true).toBigInt();
                else if (typeof message.last === "number")
                    object.last = options.longs === $String ? $String(message.last) : message.last;
                else
                    object.last = options.longs === $String ? $util.Long.prototype.toString.call(message.last) : options.longs === $Number ? new $util.LongBits(message.last.low >>> 0, message.last.high >>> 0).toNumber(true) : message.last;
            if (message.top != null && $Object.hasOwnProperty.call(message, "top"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.top = typeof message.top === "number" ? $BigInt(message.top) : $util.Long.fromBits(message.top.low >>> 0, message.top.high >>> 0, true).toBigInt();
                else if (typeof message.top === "number")
                    object.top = options.longs === $String ? $String(message.top) : message.top;
                else
                    object.top = options.longs === $String ? $util.Long.prototype.toString.call(message.top) : options.longs === $Number ? new $util.LongBits(message.top.low >>> 0, message.top.high >>> 0).toNumber(true) : message.top;
            if (message.size != null && $Object.hasOwnProperty.call(message, "size"))
                object.size = message.size;
            if (message.sort != null && $Object.hasOwnProperty.call(message, "sort"))
                object.sort = options.enums === $String ? $root.model.Sort[message.sort] === $undefined ? message.sort : $root.model.Sort[message.sort] : message.sort;
            if (message.onlyAuthor != null && $Object.hasOwnProperty.call(message, "onlyAuthor"))
                object.onlyAuthor = message.onlyAuthor;
            if (message.direction != null && $Object.hasOwnProperty.call(message, "direction"))
                object.direction = options.enums === $String ? $root.model.LoadDirection[message.direction] === $undefined ? message.direction : $root.model.LoadDirection[message.direction] : message.direction;
            return object;
        };

        /**
         * Converts this PostsQueryRequestEx to JSON.
         * @function toJSON
         * @memberof model.PostsQueryRequestEx
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PostsQueryRequestEx.prototype.toJSON = function() {
            return PostsQueryRequestEx.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PostsQueryRequestEx
         * @function getTypeUrl
         * @memberof model.PostsQueryRequestEx
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PostsQueryRequestEx.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.PostsQueryRequestEx";
        };

        return PostsQueryRequestEx;
    })();

    model.SearchRequest = (function() {

        /**
         * Properties of a SearchRequest.
         * @typedef {Object} model.SearchRequest.$Properties
         * @property {string|null} [keyword] SearchRequest keyword
         * @property {number|null} [pageSize] SearchRequest pageSize
         * @property {number|null} [offset] SearchRequest offset
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a SearchRequest.
         * @memberof model
         * @interface ISearchRequest
         * @augments model.SearchRequest.$Properties
         * @deprecated Use model.SearchRequest.$Properties instead.
         */

        /**
         * Shape of a SearchRequest.
         * @typedef {model.SearchRequest.$Properties} model.SearchRequest.$Shape
         */

        /**
         * Constructs a new SearchRequest.
         * @memberof model
         * @classdesc Represents a SearchRequest.
         * @constructor
         * @param {model.SearchRequest.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const SearchRequest = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * SearchRequest keyword.
         * @member {string} keyword
         * @memberof model.SearchRequest
         * @instance
         */
        SearchRequest.prototype.keyword = "";

        /**
         * SearchRequest pageSize.
         * @member {number} pageSize
         * @memberof model.SearchRequest
         * @instance
         */
        SearchRequest.prototype.pageSize = 0;

        /**
         * SearchRequest offset.
         * @member {number} offset
         * @memberof model.SearchRequest
         * @instance
         */
        SearchRequest.prototype.offset = 0;

        /**
         * Creates a new SearchRequest instance using the specified properties.
         * @function create
         * @memberof model.SearchRequest
         * @static
         * @param {model.SearchRequest.$Properties=} [properties] Properties to set
         * @returns {model.SearchRequest} SearchRequest instance
         * @type {{
         *   (properties: model.SearchRequest.$Shape): model.SearchRequest & model.SearchRequest.$Shape;
         *   (properties?: model.SearchRequest.$Properties): model.SearchRequest;
         * }}
         */
        SearchRequest.create = function(properties) {
            return new SearchRequest(properties);
        };

        /**
         * Encodes the specified SearchRequest message. Does not implicitly {@link model.SearchRequest.verify|verify} messages.
         * @function encode
         * @memberof model.SearchRequest
         * @static
         * @param {model.SearchRequest.$Properties} message SearchRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SearchRequest.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.keyword != null && $Object.hasOwnProperty.call(message, "keyword") && message.keyword !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.keyword);
            if (message.pageSize != null && $Object.hasOwnProperty.call(message, "pageSize") && message.pageSize !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.pageSize);
            if (message.offset != null && $Object.hasOwnProperty.call(message, "offset") && message.offset !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.offset);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified SearchRequest message, length delimited. Does not implicitly {@link model.SearchRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.SearchRequest
         * @static
         * @param {model.SearchRequest.$Properties} message SearchRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SearchRequest.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a SearchRequest message from the specified reader or buffer.
         * @function decode
         * @memberof model.SearchRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.SearchRequest & model.SearchRequest.$Shape} SearchRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SearchRequest.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.SearchRequest();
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
                            message.keyword = value;
                        else
                            delete message.keyword;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.pageSize = value;
                        else
                            delete message.pageSize;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.offset = value;
                        else
                            delete message.offset;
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
         * Decodes a SearchRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.SearchRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.SearchRequest & model.SearchRequest.$Shape} SearchRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SearchRequest.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SearchRequest message.
         * @function verify
         * @memberof model.SearchRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SearchRequest.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.keyword != null && $Object.hasOwnProperty.call(message, "keyword"))
                if (!$util.isString(message.keyword))
                    return "keyword: string expected";
            if (message.pageSize != null && $Object.hasOwnProperty.call(message, "pageSize"))
                if (!$util.isInteger(message.pageSize))
                    return "pageSize: integer expected";
            if (message.offset != null && $Object.hasOwnProperty.call(message, "offset"))
                if (!$util.isInteger(message.offset))
                    return "offset: integer expected";
            return null;
        };

        /**
         * Creates a SearchRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.SearchRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.SearchRequest} SearchRequest
         */
        SearchRequest.fromObject = function (object, _depth) {
            if (object instanceof $root.model.SearchRequest)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.SearchRequest: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.SearchRequest();
            if (object.keyword != null)
                if (typeof object.keyword !== "string" || object.keyword.length)
                    message.keyword = $String(object.keyword);
            if (object.pageSize != null)
                if ($Number(object.pageSize) !== 0)
                    message.pageSize = object.pageSize >>> 0;
            if (object.offset != null)
                if ($Number(object.offset) !== 0)
                    message.offset = object.offset >>> 0;
            return message;
        };

        /**
         * Creates a plain object from a SearchRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.SearchRequest
         * @static
         * @param {model.SearchRequest} message SearchRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SearchRequest.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.keyword = "";
                object.pageSize = 0;
                object.offset = 0;
            }
            if (message.keyword != null && $Object.hasOwnProperty.call(message, "keyword"))
                object.keyword = message.keyword;
            if (message.pageSize != null && $Object.hasOwnProperty.call(message, "pageSize"))
                object.pageSize = message.pageSize;
            if (message.offset != null && $Object.hasOwnProperty.call(message, "offset"))
                object.offset = message.offset;
            return object;
        };

        /**
         * Converts this SearchRequest to JSON.
         * @function toJSON
         * @memberof model.SearchRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SearchRequest.prototype.toJSON = function() {
            return SearchRequest.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for SearchRequest
         * @function getTypeUrl
         * @memberof model.SearchRequest
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        SearchRequest.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.SearchRequest";
        };

        return SearchRequest;
    })();

    model.TagsRequest = (function() {

        /**
         * Properties of a TagsRequest.
         * @typedef {Object} model.TagsRequest.$Properties
         * @property {boolean|null} [all] TagsRequest all
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a TagsRequest.
         * @memberof model
         * @interface ITagsRequest
         * @augments model.TagsRequest.$Properties
         * @deprecated Use model.TagsRequest.$Properties instead.
         */

        /**
         * Shape of a TagsRequest.
         * @typedef {model.TagsRequest.$Properties} model.TagsRequest.$Shape
         */

        /**
         * Constructs a new TagsRequest.
         * @memberof model
         * @classdesc Represents a TagsRequest.
         * @constructor
         * @param {model.TagsRequest.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const TagsRequest = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * TagsRequest all.
         * @member {boolean} all
         * @memberof model.TagsRequest
         * @instance
         */
        TagsRequest.prototype.all = false;

        /**
         * Creates a new TagsRequest instance using the specified properties.
         * @function create
         * @memberof model.TagsRequest
         * @static
         * @param {model.TagsRequest.$Properties=} [properties] Properties to set
         * @returns {model.TagsRequest} TagsRequest instance
         * @type {{
         *   (properties: model.TagsRequest.$Shape): model.TagsRequest & model.TagsRequest.$Shape;
         *   (properties?: model.TagsRequest.$Properties): model.TagsRequest;
         * }}
         */
        TagsRequest.create = function(properties) {
            return new TagsRequest(properties);
        };

        /**
         * Encodes the specified TagsRequest message. Does not implicitly {@link model.TagsRequest.verify|verify} messages.
         * @function encode
         * @memberof model.TagsRequest
         * @static
         * @param {model.TagsRequest.$Properties} message TagsRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TagsRequest.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.all != null && $Object.hasOwnProperty.call(message, "all") && message.all !== false)
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.all);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified TagsRequest message, length delimited. Does not implicitly {@link model.TagsRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.TagsRequest
         * @static
         * @param {model.TagsRequest.$Properties} message TagsRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TagsRequest.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a TagsRequest message from the specified reader or buffer.
         * @function decode
         * @memberof model.TagsRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.TagsRequest & model.TagsRequest.$Shape} TagsRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TagsRequest.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.TagsRequest();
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
                        if (value = reader.bool())
                            message.all = value;
                        else
                            delete message.all;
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
         * Decodes a TagsRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.TagsRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.TagsRequest & model.TagsRequest.$Shape} TagsRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TagsRequest.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TagsRequest message.
         * @function verify
         * @memberof model.TagsRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TagsRequest.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.all != null && $Object.hasOwnProperty.call(message, "all"))
                if (typeof message.all !== "boolean")
                    return "all: boolean expected";
            return null;
        };

        /**
         * Creates a TagsRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.TagsRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.TagsRequest} TagsRequest
         */
        TagsRequest.fromObject = function (object, _depth) {
            if (object instanceof $root.model.TagsRequest)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.TagsRequest: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.TagsRequest();
            if (object.all != null)
                if (object.all)
                    message.all = $Boolean(object.all);
            return message;
        };

        /**
         * Creates a plain object from a TagsRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.TagsRequest
         * @static
         * @param {model.TagsRequest} message TagsRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TagsRequest.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.all = false;
            if (message.all != null && $Object.hasOwnProperty.call(message, "all"))
                object.all = message.all;
            return object;
        };

        /**
         * Converts this TagsRequest to JSON.
         * @function toJSON
         * @memberof model.TagsRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TagsRequest.prototype.toJSON = function() {
            return TagsRequest.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for TagsRequest
         * @function getTypeUrl
         * @memberof model.TagsRequest
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        TagsRequest.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.TagsRequest";
        };

        return TagsRequest;
    })();

    model.NotificationQueryRequest = (function() {

        /**
         * Properties of a NotificationQueryRequest.
         * @typedef {Object} model.NotificationQueryRequest.$Properties
         * @property {number|Long|null} [last] NotificationQueryRequest last
         * @property {number|Long|null} [pageSize] NotificationQueryRequest pageSize
         * @property {boolean|null} [onlyUnread] NotificationQueryRequest onlyUnread
         * @property {model.NotificationType|null} [type] NotificationQueryRequest type
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a NotificationQueryRequest.
         * @memberof model
         * @interface INotificationQueryRequest
         * @augments model.NotificationQueryRequest.$Properties
         * @deprecated Use model.NotificationQueryRequest.$Properties instead.
         */

        /**
         * Shape of a NotificationQueryRequest.
         * @typedef {model.NotificationQueryRequest.$Properties} model.NotificationQueryRequest.$Shape
         */

        /**
         * Constructs a new NotificationQueryRequest.
         * @memberof model
         * @classdesc Represents a NotificationQueryRequest.
         * @constructor
         * @param {model.NotificationQueryRequest.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const NotificationQueryRequest = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * NotificationQueryRequest last.
         * @member {number|Long} last
         * @memberof model.NotificationQueryRequest
         * @instance
         */
        NotificationQueryRequest.prototype.last = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * NotificationQueryRequest pageSize.
         * @member {number|Long} pageSize
         * @memberof model.NotificationQueryRequest
         * @instance
         */
        NotificationQueryRequest.prototype.pageSize = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * NotificationQueryRequest onlyUnread.
         * @member {boolean} onlyUnread
         * @memberof model.NotificationQueryRequest
         * @instance
         */
        NotificationQueryRequest.prototype.onlyUnread = false;

        /**
         * NotificationQueryRequest type.
         * @member {model.NotificationType} type
         * @memberof model.NotificationQueryRequest
         * @instance
         */
        NotificationQueryRequest.prototype.type = 0;

        /**
         * Creates a new NotificationQueryRequest instance using the specified properties.
         * @function create
         * @memberof model.NotificationQueryRequest
         * @static
         * @param {model.NotificationQueryRequest.$Properties=} [properties] Properties to set
         * @returns {model.NotificationQueryRequest} NotificationQueryRequest instance
         * @type {{
         *   (properties: model.NotificationQueryRequest.$Shape): model.NotificationQueryRequest & model.NotificationQueryRequest.$Shape;
         *   (properties?: model.NotificationQueryRequest.$Properties): model.NotificationQueryRequest;
         * }}
         */
        NotificationQueryRequest.create = function(properties) {
            return new NotificationQueryRequest(properties);
        };

        /**
         * Encodes the specified NotificationQueryRequest message. Does not implicitly {@link model.NotificationQueryRequest.verify|verify} messages.
         * @function encode
         * @memberof model.NotificationQueryRequest
         * @static
         * @param {model.NotificationQueryRequest.$Properties} message NotificationQueryRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        NotificationQueryRequest.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.last != null && $Object.hasOwnProperty.call(message, "last") && (typeof message.last === "object" ? message.last.low || message.last.high : message.last !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.last);
            if (message.pageSize != null && $Object.hasOwnProperty.call(message, "pageSize") && (typeof message.pageSize === "object" ? message.pageSize.low || message.pageSize.high : message.pageSize !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.pageSize);
            if (message.onlyUnread != null && $Object.hasOwnProperty.call(message, "onlyUnread") && message.onlyUnread !== false)
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.onlyUnread);
            if (message.type != null && $Object.hasOwnProperty.call(message, "type") && message.type !== 0)
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.type);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified NotificationQueryRequest message, length delimited. Does not implicitly {@link model.NotificationQueryRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.NotificationQueryRequest
         * @static
         * @param {model.NotificationQueryRequest.$Properties} message NotificationQueryRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        NotificationQueryRequest.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a NotificationQueryRequest message from the specified reader or buffer.
         * @function decode
         * @memberof model.NotificationQueryRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.NotificationQueryRequest & model.NotificationQueryRequest.$Shape} NotificationQueryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        NotificationQueryRequest.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.NotificationQueryRequest();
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
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.last = value;
                        else
                            delete message.last;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.pageSize = value;
                        else
                            delete message.pageSize;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.onlyUnread = value;
                        else
                            delete message.onlyUnread;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.type = value;
                        else
                            delete message.type;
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
         * Decodes a NotificationQueryRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.NotificationQueryRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.NotificationQueryRequest & model.NotificationQueryRequest.$Shape} NotificationQueryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        NotificationQueryRequest.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a NotificationQueryRequest message.
         * @function verify
         * @memberof model.NotificationQueryRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        NotificationQueryRequest.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.last != null && $Object.hasOwnProperty.call(message, "last"))
                if (!$util.isInteger(message.last) && !(message.last && $util.isInteger(message.last.low) && $util.isInteger(message.last.high)))
                    return "last: integer|Long expected";
            if (message.pageSize != null && $Object.hasOwnProperty.call(message, "pageSize"))
                if (!$util.isInteger(message.pageSize) && !(message.pageSize && $util.isInteger(message.pageSize.low) && $util.isInteger(message.pageSize.high)))
                    return "pageSize: integer|Long expected";
            if (message.onlyUnread != null && $Object.hasOwnProperty.call(message, "onlyUnread"))
                if (typeof message.onlyUnread !== "boolean")
                    return "onlyUnread: boolean expected";
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                if (typeof message.type !== "number" || (message.type | 0) !== message.type)
                    return "type: enum value expected";
            return null;
        };

        /**
         * Creates a NotificationQueryRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.NotificationQueryRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.NotificationQueryRequest} NotificationQueryRequest
         */
        NotificationQueryRequest.fromObject = function (object, _depth) {
            if (object instanceof $root.model.NotificationQueryRequest)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.NotificationQueryRequest: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.NotificationQueryRequest();
            if (object.last != null)
                if (typeof object.last === "object" ? object.last.low || object.last.high : $Number(object.last) !== 0)
                    if ($util.Long)
                        message.last = $util.Long.fromValue(object.last, false);
                    else if (typeof object.last === "string")
                        message.last = $parseInt(object.last, 10);
                    else if (typeof object.last === "number")
                        message.last = object.last;
                    else if (typeof object.last === "object")
                        message.last = new $util.LongBits(object.last.low >>> 0, object.last.high >>> 0).toNumber();
            if (object.pageSize != null)
                if (typeof object.pageSize === "object" ? object.pageSize.low || object.pageSize.high : $Number(object.pageSize) !== 0)
                    if ($util.Long)
                        message.pageSize = $util.Long.fromValue(object.pageSize, true);
                    else if (typeof object.pageSize === "string")
                        message.pageSize = $parseInt(object.pageSize, 10);
                    else if (typeof object.pageSize === "number")
                        message.pageSize = object.pageSize;
                    else if (typeof object.pageSize === "object")
                        message.pageSize = new $util.LongBits(object.pageSize.low >>> 0, object.pageSize.high >>> 0).toNumber(true);
            if (object.onlyUnread != null)
                if (object.onlyUnread)
                    message.onlyUnread = $Boolean(object.onlyUnread);
            if (object.type !== 0 && (typeof object.type !== "string" || $root.model.NotificationType[object.type] !== 0))
                switch (object.type) {
                case "THREADREPLIED":
                case 0:
                    message.type = 0;
                    break;
                case "POSTREPLIED":
                case 1:
                    message.type = 1;
                    break;
                case "SYSTEM":
                case 2:
                    message.type = 2;
                    break;
                default:
                    if (typeof object.type === "number" && (object.type | 0) === object.type)
                        message.type = object.type;
                }
            return message;
        };

        /**
         * Creates a plain object from a NotificationQueryRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.NotificationQueryRequest
         * @static
         * @param {model.NotificationQueryRequest} message NotificationQueryRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        NotificationQueryRequest.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.last = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.last = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.pageSize = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.pageSize = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.onlyUnread = false;
                object.type = options.enums === $String ? "THREADREPLIED" : 0;
            }
            if (message.last != null && $Object.hasOwnProperty.call(message, "last"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.last = typeof message.last === "number" ? $BigInt(message.last) : $util.Long.fromBits(message.last.low >>> 0, message.last.high >>> 0, false).toBigInt();
                else if (typeof message.last === "number")
                    object.last = options.longs === $String ? $String(message.last) : message.last;
                else
                    object.last = options.longs === $String ? $util.Long.prototype.toString.call(message.last) : options.longs === $Number ? new $util.LongBits(message.last.low >>> 0, message.last.high >>> 0).toNumber() : message.last;
            if (message.pageSize != null && $Object.hasOwnProperty.call(message, "pageSize"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.pageSize = typeof message.pageSize === "number" ? $BigInt(message.pageSize) : $util.Long.fromBits(message.pageSize.low >>> 0, message.pageSize.high >>> 0, true).toBigInt();
                else if (typeof message.pageSize === "number")
                    object.pageSize = options.longs === $String ? $String(message.pageSize) : message.pageSize;
                else
                    object.pageSize = options.longs === $String ? $util.Long.prototype.toString.call(message.pageSize) : options.longs === $Number ? new $util.LongBits(message.pageSize.low >>> 0, message.pageSize.high >>> 0).toNumber(true) : message.pageSize;
            if (message.onlyUnread != null && $Object.hasOwnProperty.call(message, "onlyUnread"))
                object.onlyUnread = message.onlyUnread;
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                object.type = options.enums === $String ? $root.model.NotificationType[message.type] === $undefined ? message.type : $root.model.NotificationType[message.type] : message.type;
            return object;
        };

        /**
         * Converts this NotificationQueryRequest to JSON.
         * @function toJSON
         * @memberof model.NotificationQueryRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        NotificationQueryRequest.prototype.toJSON = function() {
            return NotificationQueryRequest.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for NotificationQueryRequest
         * @function getTypeUrl
         * @memberof model.NotificationQueryRequest
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        NotificationQueryRequest.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.NotificationQueryRequest";
        };

        return NotificationQueryRequest;
    })();

    model.ThreadsResponse = (function() {

        /**
         * Properties of a ThreadsResponse.
         * @typedef {Object} model.ThreadsResponse.$Properties
         * @property {Array.<model.Thread.$Properties>|null} [threads] ThreadsResponse threads
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a ThreadsResponse.
         * @memberof model
         * @interface IThreadsResponse
         * @augments model.ThreadsResponse.$Properties
         * @deprecated Use model.ThreadsResponse.$Properties instead.
         */

        /**
         * Shape of a ThreadsResponse.
         * @typedef {model.ThreadsResponse.$Properties} model.ThreadsResponse.$Shape
         */

        /**
         * Constructs a new ThreadsResponse.
         * @memberof model
         * @classdesc Represents a ThreadsResponse.
         * @constructor
         * @param {model.ThreadsResponse.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ThreadsResponse = function (properties) {
            this.threads = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ThreadsResponse threads.
         * @member {Array.<model.Thread.$Properties>} threads
         * @memberof model.ThreadsResponse
         * @instance
         */
        ThreadsResponse.prototype.threads = $util.emptyArray;

        /**
         * Creates a new ThreadsResponse instance using the specified properties.
         * @function create
         * @memberof model.ThreadsResponse
         * @static
         * @param {model.ThreadsResponse.$Properties=} [properties] Properties to set
         * @returns {model.ThreadsResponse} ThreadsResponse instance
         * @type {{
         *   (properties: model.ThreadsResponse.$Shape): model.ThreadsResponse & model.ThreadsResponse.$Shape;
         *   (properties?: model.ThreadsResponse.$Properties): model.ThreadsResponse;
         * }}
         */
        ThreadsResponse.create = function(properties) {
            return new ThreadsResponse(properties);
        };

        /**
         * Encodes the specified ThreadsResponse message. Does not implicitly {@link model.ThreadsResponse.verify|verify} messages.
         * @function encode
         * @memberof model.ThreadsResponse
         * @static
         * @param {model.ThreadsResponse.$Properties} message ThreadsResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ThreadsResponse.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.threads != null && message.threads.length)
                for (let i = 0; i < message.threads.length; ++i)
                    $root.model.Thread.encode(message.threads[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ThreadsResponse message, length delimited. Does not implicitly {@link model.ThreadsResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.ThreadsResponse
         * @static
         * @param {model.ThreadsResponse.$Properties} message ThreadsResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ThreadsResponse.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a ThreadsResponse message from the specified reader or buffer.
         * @function decode
         * @memberof model.ThreadsResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.ThreadsResponse & model.ThreadsResponse.$Shape} ThreadsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ThreadsResponse.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.ThreadsResponse();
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
                        if (!(message.threads && message.threads.length))
                            message.threads = [];
                        message.threads.push($root.model.Thread.decode(reader, reader.uint32(), $undefined, _depth + 1));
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
         * Decodes a ThreadsResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.ThreadsResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.ThreadsResponse & model.ThreadsResponse.$Shape} ThreadsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ThreadsResponse.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ThreadsResponse message.
         * @function verify
         * @memberof model.ThreadsResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ThreadsResponse.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.threads != null && $Object.hasOwnProperty.call(message, "threads")) {
                if (!$Array.isArray(message.threads))
                    return "threads: array expected";
                for (let i = 0; i < message.threads.length; ++i) {
                    let error = $root.model.Thread.verify(message.threads[i], _depth + 1);
                    if (error)
                        return "threads." + error;
                }
            }
            return null;
        };

        /**
         * Creates a ThreadsResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.ThreadsResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.ThreadsResponse} ThreadsResponse
         */
        ThreadsResponse.fromObject = function (object, _depth) {
            if (object instanceof $root.model.ThreadsResponse)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.ThreadsResponse: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.ThreadsResponse();
            if (object.threads) {
                if (!$Array.isArray(object.threads))
                    throw $TypeError(".model.ThreadsResponse.threads: array expected");
                message.threads = $Array(object.threads.length);
                for (let i = 0; i < object.threads.length; ++i) {
                    if (!$util.isObject(object.threads[i]))
                        throw $TypeError(".model.ThreadsResponse.threads: object expected");
                    message.threads[i] = $root.model.Thread.fromObject(object.threads[i], _depth + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a ThreadsResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.ThreadsResponse
         * @static
         * @param {model.ThreadsResponse} message ThreadsResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ThreadsResponse.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.threads = [];
            if (message.threads && message.threads.length) {
                object.threads = $Array(message.threads.length);
                for (let j = 0; j < message.threads.length; ++j)
                    object.threads[j] = $root.model.Thread.toObject(message.threads[j], options, _depth + 1);
            }
            return object;
        };

        /**
         * Converts this ThreadsResponse to JSON.
         * @function toJSON
         * @memberof model.ThreadsResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ThreadsResponse.prototype.toJSON = function() {
            return ThreadsResponse.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ThreadsResponse
         * @function getTypeUrl
         * @memberof model.ThreadsResponse
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ThreadsResponse.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.ThreadsResponse";
        };

        return ThreadsResponse;
    })();

    model.PostsResponse = (function() {

        /**
         * Properties of a PostsResponse.
         * @typedef {Object} model.PostsResponse.$Properties
         * @property {Array.<model.Post.$Properties>|null} [posts] PostsResponse posts
         * @property {number|Long|null} [total] PostsResponse total
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PostsResponse.
         * @memberof model
         * @interface IPostsResponse
         * @augments model.PostsResponse.$Properties
         * @deprecated Use model.PostsResponse.$Properties instead.
         */

        /**
         * Shape of a PostsResponse.
         * @typedef {model.PostsResponse.$Properties} model.PostsResponse.$Shape
         */

        /**
         * Constructs a new PostsResponse.
         * @memberof model
         * @classdesc Represents a PostsResponse.
         * @constructor
         * @param {model.PostsResponse.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const PostsResponse = function (properties) {
            this.posts = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PostsResponse posts.
         * @member {Array.<model.Post.$Properties>} posts
         * @memberof model.PostsResponse
         * @instance
         */
        PostsResponse.prototype.posts = $util.emptyArray;

        /**
         * PostsResponse total.
         * @member {number|Long} total
         * @memberof model.PostsResponse
         * @instance
         */
        PostsResponse.prototype.total = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Creates a new PostsResponse instance using the specified properties.
         * @function create
         * @memberof model.PostsResponse
         * @static
         * @param {model.PostsResponse.$Properties=} [properties] Properties to set
         * @returns {model.PostsResponse} PostsResponse instance
         * @type {{
         *   (properties: model.PostsResponse.$Shape): model.PostsResponse & model.PostsResponse.$Shape;
         *   (properties?: model.PostsResponse.$Properties): model.PostsResponse;
         * }}
         */
        PostsResponse.create = function(properties) {
            return new PostsResponse(properties);
        };

        /**
         * Encodes the specified PostsResponse message. Does not implicitly {@link model.PostsResponse.verify|verify} messages.
         * @function encode
         * @memberof model.PostsResponse
         * @static
         * @param {model.PostsResponse.$Properties} message PostsResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PostsResponse.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.posts != null && message.posts.length)
                for (let i = 0; i < message.posts.length; ++i)
                    $root.model.Post.encode(message.posts[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.total != null && $Object.hasOwnProperty.call(message, "total") && (typeof message.total === "object" ? message.total.low || message.total.high : message.total !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.total);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PostsResponse message, length delimited. Does not implicitly {@link model.PostsResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.PostsResponse
         * @static
         * @param {model.PostsResponse.$Properties} message PostsResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PostsResponse.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PostsResponse message from the specified reader or buffer.
         * @function decode
         * @memberof model.PostsResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.PostsResponse & model.PostsResponse.$Shape} PostsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PostsResponse.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.PostsResponse();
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
                        if (!(message.posts && message.posts.length))
                            message.posts = [];
                        message.posts.push($root.model.Post.decode(reader, reader.uint32(), $undefined, _depth + 1));
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.total = value;
                        else
                            delete message.total;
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
         * Decodes a PostsResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.PostsResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.PostsResponse & model.PostsResponse.$Shape} PostsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PostsResponse.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PostsResponse message.
         * @function verify
         * @memberof model.PostsResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PostsResponse.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.posts != null && $Object.hasOwnProperty.call(message, "posts")) {
                if (!$Array.isArray(message.posts))
                    return "posts: array expected";
                for (let i = 0; i < message.posts.length; ++i) {
                    let error = $root.model.Post.verify(message.posts[i], _depth + 1);
                    if (error)
                        return "posts." + error;
                }
            }
            if (message.total != null && $Object.hasOwnProperty.call(message, "total"))
                if (!$util.isInteger(message.total) && !(message.total && $util.isInteger(message.total.low) && $util.isInteger(message.total.high)))
                    return "total: integer|Long expected";
            return null;
        };

        /**
         * Creates a PostsResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.PostsResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.PostsResponse} PostsResponse
         */
        PostsResponse.fromObject = function (object, _depth) {
            if (object instanceof $root.model.PostsResponse)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.PostsResponse: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.PostsResponse();
            if (object.posts) {
                if (!$Array.isArray(object.posts))
                    throw $TypeError(".model.PostsResponse.posts: array expected");
                message.posts = $Array(object.posts.length);
                for (let i = 0; i < object.posts.length; ++i) {
                    if (!$util.isObject(object.posts[i]))
                        throw $TypeError(".model.PostsResponse.posts: object expected");
                    message.posts[i] = $root.model.Post.fromObject(object.posts[i], _depth + 1);
                }
            }
            if (object.total != null)
                if (typeof object.total === "object" ? object.total.low || object.total.high : $Number(object.total) !== 0)
                    if ($util.Long)
                        message.total = $util.Long.fromValue(object.total, true);
                    else if (typeof object.total === "string")
                        message.total = $parseInt(object.total, 10);
                    else if (typeof object.total === "number")
                        message.total = object.total;
                    else if (typeof object.total === "object")
                        message.total = new $util.LongBits(object.total.low >>> 0, object.total.high >>> 0).toNumber(true);
            return message;
        };

        /**
         * Creates a plain object from a PostsResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.PostsResponse
         * @static
         * @param {model.PostsResponse} message PostsResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PostsResponse.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.posts = [];
            if (options.defaults)
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.total = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.total = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            if (message.posts && message.posts.length) {
                object.posts = $Array(message.posts.length);
                for (let j = 0; j < message.posts.length; ++j)
                    object.posts[j] = $root.model.Post.toObject(message.posts[j], options, _depth + 1);
            }
            if (message.total != null && $Object.hasOwnProperty.call(message, "total"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.total = typeof message.total === "number" ? $BigInt(message.total) : $util.Long.fromBits(message.total.low >>> 0, message.total.high >>> 0, true).toBigInt();
                else if (typeof message.total === "number")
                    object.total = options.longs === $String ? $String(message.total) : message.total;
                else
                    object.total = options.longs === $String ? $util.Long.prototype.toString.call(message.total) : options.longs === $Number ? new $util.LongBits(message.total.low >>> 0, message.total.high >>> 0).toNumber(true) : message.total;
            return object;
        };

        /**
         * Converts this PostsResponse to JSON.
         * @function toJSON
         * @memberof model.PostsResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PostsResponse.prototype.toJSON = function() {
            return PostsResponse.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PostsResponse
         * @function getTypeUrl
         * @memberof model.PostsResponse
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PostsResponse.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.PostsResponse";
        };

        return PostsResponse;
    })();

    model.RateRequest = (function() {

        /**
         * Properties of a RateRequest.
         * @typedef {Object} model.RateRequest.$Properties
         * @property {number|Long|null} [id] RateRequest id
         * @property {model.RateType|null} [type] RateRequest type
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a RateRequest.
         * @memberof model
         * @interface IRateRequest
         * @augments model.RateRequest.$Properties
         * @deprecated Use model.RateRequest.$Properties instead.
         */

        /**
         * Shape of a RateRequest.
         * @typedef {model.RateRequest.$Properties} model.RateRequest.$Shape
         */

        /**
         * Constructs a new RateRequest.
         * @memberof model
         * @classdesc Represents a RateRequest.
         * @constructor
         * @param {model.RateRequest.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const RateRequest = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * RateRequest id.
         * @member {number|Long} id
         * @memberof model.RateRequest
         * @instance
         */
        RateRequest.prototype.id = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * RateRequest type.
         * @member {model.RateType} type
         * @memberof model.RateRequest
         * @instance
         */
        RateRequest.prototype.type = 0;

        /**
         * Creates a new RateRequest instance using the specified properties.
         * @function create
         * @memberof model.RateRequest
         * @static
         * @param {model.RateRequest.$Properties=} [properties] Properties to set
         * @returns {model.RateRequest} RateRequest instance
         * @type {{
         *   (properties: model.RateRequest.$Shape): model.RateRequest & model.RateRequest.$Shape;
         *   (properties?: model.RateRequest.$Properties): model.RateRequest;
         * }}
         */
        RateRequest.create = function(properties) {
            return new RateRequest(properties);
        };

        /**
         * Encodes the specified RateRequest message. Does not implicitly {@link model.RateRequest.verify|verify} messages.
         * @function encode
         * @memberof model.RateRequest
         * @static
         * @param {model.RateRequest.$Properties} message RateRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RateRequest.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.id != null && $Object.hasOwnProperty.call(message, "id") && (typeof message.id === "object" ? message.id.low || message.id.high : message.id !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.id);
            if (message.type != null && $Object.hasOwnProperty.call(message, "type") && message.type !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.type);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified RateRequest message, length delimited. Does not implicitly {@link model.RateRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.RateRequest
         * @static
         * @param {model.RateRequest.$Properties} message RateRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RateRequest.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a RateRequest message from the specified reader or buffer.
         * @function decode
         * @memberof model.RateRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.RateRequest & model.RateRequest.$Shape} RateRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RateRequest.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.RateRequest();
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
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.id = value;
                        else
                            delete message.id;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.type = value;
                        else
                            delete message.type;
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
         * Decodes a RateRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.RateRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.RateRequest & model.RateRequest.$Shape} RateRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RateRequest.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RateRequest message.
         * @function verify
         * @memberof model.RateRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RateRequest.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                if (typeof message.type !== "number" || (message.type | 0) !== message.type)
                    return "type: enum value expected";
            return null;
        };

        /**
         * Creates a RateRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.RateRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.RateRequest} RateRequest
         */
        RateRequest.fromObject = function (object, _depth) {
            if (object instanceof $root.model.RateRequest)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.RateRequest: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.RateRequest();
            if (object.id != null)
                if (typeof object.id === "object" ? object.id.low || object.id.high : $Number(object.id) !== 0)
                    if ($util.Long)
                        message.id = $util.Long.fromValue(object.id, true);
                    else if (typeof object.id === "string")
                        message.id = $parseInt(object.id, 10);
                    else if (typeof object.id === "number")
                        message.id = object.id;
                    else if (typeof object.id === "object")
                        message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber(true);
            if (object.type !== 0 && (typeof object.type !== "string" || $root.model.RateType[object.type] !== 0))
                switch (object.type) {
                case "RATETYPENORMAL":
                case 0:
                    message.type = 0;
                    break;
                case "RATETYPEHATE":
                case -1:
                    message.type = -1;
                    break;
                case "RATETYPELIKE":
                case 1:
                    message.type = 1;
                    break;
                default:
                    if (typeof object.type === "number" && (object.type | 0) === object.type)
                        message.type = object.type;
                }
            return message;
        };

        /**
         * Creates a plain object from a RateRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.RateRequest
         * @static
         * @param {model.RateRequest} message RateRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RateRequest.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.id = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.id = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.type = options.enums === $String ? "RATETYPENORMAL" : 0;
            }
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.id = typeof message.id === "number" ? $BigInt(message.id) : $util.Long.fromBits(message.id.low >>> 0, message.id.high >>> 0, true).toBigInt();
                else if (typeof message.id === "number")
                    object.id = options.longs === $String ? $String(message.id) : message.id;
                else
                    object.id = options.longs === $String ? $util.Long.prototype.toString.call(message.id) : options.longs === $Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber(true) : message.id;
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                object.type = options.enums === $String ? $root.model.RateType[message.type] === $undefined ? message.type : $root.model.RateType[message.type] : message.type;
            return object;
        };

        /**
         * Converts this RateRequest to JSON.
         * @function toJSON
         * @memberof model.RateRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RateRequest.prototype.toJSON = function() {
            return RateRequest.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for RateRequest
         * @function getTypeUrl
         * @memberof model.RateRequest
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        RateRequest.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.RateRequest";
        };

        return RateRequest;
    })();

    model.AppreciateRequest = (function() {

        /**
         * Properties of an AppreciateRequest.
         * @typedef {Object} model.AppreciateRequest.$Properties
         * @property {number|Long|null} [id] AppreciateRequest id
         * @property {number|null} [amount] AppreciateRequest amount
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an AppreciateRequest.
         * @memberof model
         * @interface IAppreciateRequest
         * @augments model.AppreciateRequest.$Properties
         * @deprecated Use model.AppreciateRequest.$Properties instead.
         */

        /**
         * Shape of an AppreciateRequest.
         * @typedef {model.AppreciateRequest.$Properties} model.AppreciateRequest.$Shape
         */

        /**
         * Constructs a new AppreciateRequest.
         * @memberof model
         * @classdesc Represents an AppreciateRequest.
         * @constructor
         * @param {model.AppreciateRequest.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const AppreciateRequest = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * AppreciateRequest id.
         * @member {number|Long} id
         * @memberof model.AppreciateRequest
         * @instance
         */
        AppreciateRequest.prototype.id = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * AppreciateRequest amount.
         * @member {number} amount
         * @memberof model.AppreciateRequest
         * @instance
         */
        AppreciateRequest.prototype.amount = 0;

        /**
         * Creates a new AppreciateRequest instance using the specified properties.
         * @function create
         * @memberof model.AppreciateRequest
         * @static
         * @param {model.AppreciateRequest.$Properties=} [properties] Properties to set
         * @returns {model.AppreciateRequest} AppreciateRequest instance
         * @type {{
         *   (properties: model.AppreciateRequest.$Shape): model.AppreciateRequest & model.AppreciateRequest.$Shape;
         *   (properties?: model.AppreciateRequest.$Properties): model.AppreciateRequest;
         * }}
         */
        AppreciateRequest.create = function(properties) {
            return new AppreciateRequest(properties);
        };

        /**
         * Encodes the specified AppreciateRequest message. Does not implicitly {@link model.AppreciateRequest.verify|verify} messages.
         * @function encode
         * @memberof model.AppreciateRequest
         * @static
         * @param {model.AppreciateRequest.$Properties} message AppreciateRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AppreciateRequest.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.id != null && $Object.hasOwnProperty.call(message, "id") && (typeof message.id === "object" ? message.id.low || message.id.high : message.id !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.id);
            if (message.amount != null && $Object.hasOwnProperty.call(message, "amount") && message.amount !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.amount);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified AppreciateRequest message, length delimited. Does not implicitly {@link model.AppreciateRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.AppreciateRequest
         * @static
         * @param {model.AppreciateRequest.$Properties} message AppreciateRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        AppreciateRequest.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an AppreciateRequest message from the specified reader or buffer.
         * @function decode
         * @memberof model.AppreciateRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.AppreciateRequest & model.AppreciateRequest.$Shape} AppreciateRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AppreciateRequest.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.AppreciateRequest();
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
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.id = value;
                        else
                            delete message.id;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.amount = value;
                        else
                            delete message.amount;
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
         * Decodes an AppreciateRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.AppreciateRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.AppreciateRequest & model.AppreciateRequest.$Shape} AppreciateRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        AppreciateRequest.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an AppreciateRequest message.
         * @function verify
         * @memberof model.AppreciateRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        AppreciateRequest.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.amount != null && $Object.hasOwnProperty.call(message, "amount"))
                if (!$util.isInteger(message.amount))
                    return "amount: integer expected";
            return null;
        };

        /**
         * Creates an AppreciateRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.AppreciateRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.AppreciateRequest} AppreciateRequest
         */
        AppreciateRequest.fromObject = function (object, _depth) {
            if (object instanceof $root.model.AppreciateRequest)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.AppreciateRequest: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.AppreciateRequest();
            if (object.id != null)
                if (typeof object.id === "object" ? object.id.low || object.id.high : $Number(object.id) !== 0)
                    if ($util.Long)
                        message.id = $util.Long.fromValue(object.id, true);
                    else if (typeof object.id === "string")
                        message.id = $parseInt(object.id, 10);
                    else if (typeof object.id === "number")
                        message.id = object.id;
                    else if (typeof object.id === "object")
                        message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber(true);
            if (object.amount != null)
                if ($Number(object.amount) !== 0)
                    message.amount = object.amount | 0;
            return message;
        };

        /**
         * Creates a plain object from an AppreciateRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.AppreciateRequest
         * @static
         * @param {model.AppreciateRequest} message AppreciateRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        AppreciateRequest.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.id = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.id = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.amount = 0;
            }
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.id = typeof message.id === "number" ? $BigInt(message.id) : $util.Long.fromBits(message.id.low >>> 0, message.id.high >>> 0, true).toBigInt();
                else if (typeof message.id === "number")
                    object.id = options.longs === $String ? $String(message.id) : message.id;
                else
                    object.id = options.longs === $String ? $util.Long.prototype.toString.call(message.id) : options.longs === $Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber(true) : message.id;
            if (message.amount != null && $Object.hasOwnProperty.call(message, "amount"))
                object.amount = message.amount;
            return object;
        };

        /**
         * Converts this AppreciateRequest to JSON.
         * @function toJSON
         * @memberof model.AppreciateRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        AppreciateRequest.prototype.toJSON = function() {
            return AppreciateRequest.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for AppreciateRequest
         * @function getTypeUrl
         * @memberof model.AppreciateRequest
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        AppreciateRequest.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.AppreciateRequest";
        };

        return AppreciateRequest;
    })();

    model.FavRequest = (function() {

        /**
         * Properties of a FavRequest.
         * @typedef {Object} model.FavRequest.$Properties
         * @property {number|Long|null} [id] FavRequest id
         * @property {boolean|null} [isFav] FavRequest isFav
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a FavRequest.
         * @memberof model
         * @interface IFavRequest
         * @augments model.FavRequest.$Properties
         * @deprecated Use model.FavRequest.$Properties instead.
         */

        /**
         * Shape of a FavRequest.
         * @typedef {model.FavRequest.$Properties} model.FavRequest.$Shape
         */

        /**
         * Constructs a new FavRequest.
         * @memberof model
         * @classdesc Represents a FavRequest.
         * @constructor
         * @param {model.FavRequest.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const FavRequest = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * FavRequest id.
         * @member {number|Long} id
         * @memberof model.FavRequest
         * @instance
         */
        FavRequest.prototype.id = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * FavRequest isFav.
         * @member {boolean} isFav
         * @memberof model.FavRequest
         * @instance
         */
        FavRequest.prototype.isFav = false;

        /**
         * Creates a new FavRequest instance using the specified properties.
         * @function create
         * @memberof model.FavRequest
         * @static
         * @param {model.FavRequest.$Properties=} [properties] Properties to set
         * @returns {model.FavRequest} FavRequest instance
         * @type {{
         *   (properties: model.FavRequest.$Shape): model.FavRequest & model.FavRequest.$Shape;
         *   (properties?: model.FavRequest.$Properties): model.FavRequest;
         * }}
         */
        FavRequest.create = function(properties) {
            return new FavRequest(properties);
        };

        /**
         * Encodes the specified FavRequest message. Does not implicitly {@link model.FavRequest.verify|verify} messages.
         * @function encode
         * @memberof model.FavRequest
         * @static
         * @param {model.FavRequest.$Properties} message FavRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FavRequest.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.id != null && $Object.hasOwnProperty.call(message, "id") && (typeof message.id === "object" ? message.id.low || message.id.high : message.id !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.id);
            if (message.isFav != null && $Object.hasOwnProperty.call(message, "isFav") && message.isFav !== false)
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.isFav);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified FavRequest message, length delimited. Does not implicitly {@link model.FavRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.FavRequest
         * @static
         * @param {model.FavRequest.$Properties} message FavRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FavRequest.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a FavRequest message from the specified reader or buffer.
         * @function decode
         * @memberof model.FavRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.FavRequest & model.FavRequest.$Shape} FavRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FavRequest.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.FavRequest();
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
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.id = value;
                        else
                            delete message.id;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isFav = value;
                        else
                            delete message.isFav;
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
         * Decodes a FavRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.FavRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.FavRequest & model.FavRequest.$Shape} FavRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FavRequest.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FavRequest message.
         * @function verify
         * @memberof model.FavRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FavRequest.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.isFav != null && $Object.hasOwnProperty.call(message, "isFav"))
                if (typeof message.isFav !== "boolean")
                    return "isFav: boolean expected";
            return null;
        };

        /**
         * Creates a FavRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.FavRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.FavRequest} FavRequest
         */
        FavRequest.fromObject = function (object, _depth) {
            if (object instanceof $root.model.FavRequest)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.FavRequest: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.FavRequest();
            if (object.id != null)
                if (typeof object.id === "object" ? object.id.low || object.id.high : $Number(object.id) !== 0)
                    if ($util.Long)
                        message.id = $util.Long.fromValue(object.id, true);
                    else if (typeof object.id === "string")
                        message.id = $parseInt(object.id, 10);
                    else if (typeof object.id === "number")
                        message.id = object.id;
                    else if (typeof object.id === "object")
                        message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber(true);
            if (object.isFav != null)
                if (object.isFav)
                    message.isFav = $Boolean(object.isFav);
            return message;
        };

        /**
         * Creates a plain object from a FavRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.FavRequest
         * @static
         * @param {model.FavRequest} message FavRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FavRequest.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.id = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.id = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.isFav = false;
            }
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.id = typeof message.id === "number" ? $BigInt(message.id) : $util.Long.fromBits(message.id.low >>> 0, message.id.high >>> 0, true).toBigInt();
                else if (typeof message.id === "number")
                    object.id = options.longs === $String ? $String(message.id) : message.id;
                else
                    object.id = options.longs === $String ? $util.Long.prototype.toString.call(message.id) : options.longs === $Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber(true) : message.id;
            if (message.isFav != null && $Object.hasOwnProperty.call(message, "isFav"))
                object.isFav = message.isFav;
            return object;
        };

        /**
         * Converts this FavRequest to JSON.
         * @function toJSON
         * @memberof model.FavRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FavRequest.prototype.toJSON = function() {
            return FavRequest.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for FavRequest
         * @function getTypeUrl
         * @memberof model.FavRequest
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        FavRequest.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.FavRequest";
        };

        return FavRequest;
    })();

    model.IDRequest = (function() {

        /**
         * Properties of a IDRequest.
         * @typedef {Object} model.IDRequest.$Properties
         * @property {number|Long|null} [id] IDRequest id
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a IDRequest.
         * @memberof model
         * @interface IIDRequest
         * @augments model.IDRequest.$Properties
         * @deprecated Use model.IDRequest.$Properties instead.
         */

        /**
         * Shape of a IDRequest.
         * @typedef {model.IDRequest.$Properties} model.IDRequest.$Shape
         */

        /**
         * Constructs a new IDRequest.
         * @memberof model
         * @classdesc Represents a IDRequest.
         * @constructor
         * @param {model.IDRequest.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const IDRequest = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * IDRequest id.
         * @member {number|Long} id
         * @memberof model.IDRequest
         * @instance
         */
        IDRequest.prototype.id = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Creates a new IDRequest instance using the specified properties.
         * @function create
         * @memberof model.IDRequest
         * @static
         * @param {model.IDRequest.$Properties=} [properties] Properties to set
         * @returns {model.IDRequest} IDRequest instance
         * @type {{
         *   (properties: model.IDRequest.$Shape): model.IDRequest & model.IDRequest.$Shape;
         *   (properties?: model.IDRequest.$Properties): model.IDRequest;
         * }}
         */
        IDRequest.create = function(properties) {
            return new IDRequest(properties);
        };

        /**
         * Encodes the specified IDRequest message. Does not implicitly {@link model.IDRequest.verify|verify} messages.
         * @function encode
         * @memberof model.IDRequest
         * @static
         * @param {model.IDRequest.$Properties} message IDRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IDRequest.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.id != null && $Object.hasOwnProperty.call(message, "id") && (typeof message.id === "object" ? message.id.low || message.id.high : message.id !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.id);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified IDRequest message, length delimited. Does not implicitly {@link model.IDRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.IDRequest
         * @static
         * @param {model.IDRequest.$Properties} message IDRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IDRequest.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a IDRequest message from the specified reader or buffer.
         * @function decode
         * @memberof model.IDRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.IDRequest & model.IDRequest.$Shape} IDRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IDRequest.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.IDRequest();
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
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.id = value;
                        else
                            delete message.id;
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
         * Decodes a IDRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.IDRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.IDRequest & model.IDRequest.$Shape} IDRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IDRequest.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a IDRequest message.
         * @function verify
         * @memberof model.IDRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        IDRequest.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            return null;
        };

        /**
         * Creates a IDRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.IDRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.IDRequest} IDRequest
         */
        IDRequest.fromObject = function (object, _depth) {
            if (object instanceof $root.model.IDRequest)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.IDRequest: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.IDRequest();
            if (object.id != null)
                if (typeof object.id === "object" ? object.id.low || object.id.high : $Number(object.id) !== 0)
                    if ($util.Long)
                        message.id = $util.Long.fromValue(object.id, true);
                    else if (typeof object.id === "string")
                        message.id = $parseInt(object.id, 10);
                    else if (typeof object.id === "number")
                        message.id = object.id;
                    else if (typeof object.id === "object")
                        message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber(true);
            return message;
        };

        /**
         * Creates a plain object from a IDRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.IDRequest
         * @static
         * @param {model.IDRequest} message IDRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        IDRequest.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.id = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.id = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            if (message.id != null && $Object.hasOwnProperty.call(message, "id"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.id = typeof message.id === "number" ? $BigInt(message.id) : $util.Long.fromBits(message.id.low >>> 0, message.id.high >>> 0, true).toBigInt();
                else if (typeof message.id === "number")
                    object.id = options.longs === $String ? $String(message.id) : message.id;
                else
                    object.id = options.longs === $String ? $util.Long.prototype.toString.call(message.id) : options.longs === $Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber(true) : message.id;
            return object;
        };

        /**
         * Converts this IDRequest to JSON.
         * @function toJSON
         * @memberof model.IDRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        IDRequest.prototype.toJSON = function() {
            return IDRequest.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for IDRequest
         * @function getTypeUrl
         * @memberof model.IDRequest
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        IDRequest.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.IDRequest";
        };

        return IDRequest;
    })();

    model.CategoriesResponse = (function() {

        /**
         * Properties of a CategoriesResponse.
         * @typedef {Object} model.CategoriesResponse.$Properties
         * @property {Array.<model.Category.$Properties>|null} [categories] CategoriesResponse categories
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a CategoriesResponse.
         * @memberof model
         * @interface ICategoriesResponse
         * @augments model.CategoriesResponse.$Properties
         * @deprecated Use model.CategoriesResponse.$Properties instead.
         */

        /**
         * Shape of a CategoriesResponse.
         * @typedef {model.CategoriesResponse.$Properties} model.CategoriesResponse.$Shape
         */

        /**
         * Constructs a new CategoriesResponse.
         * @memberof model
         * @classdesc Represents a CategoriesResponse.
         * @constructor
         * @param {model.CategoriesResponse.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const CategoriesResponse = function (properties) {
            this.categories = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * CategoriesResponse categories.
         * @member {Array.<model.Category.$Properties>} categories
         * @memberof model.CategoriesResponse
         * @instance
         */
        CategoriesResponse.prototype.categories = $util.emptyArray;

        /**
         * Creates a new CategoriesResponse instance using the specified properties.
         * @function create
         * @memberof model.CategoriesResponse
         * @static
         * @param {model.CategoriesResponse.$Properties=} [properties] Properties to set
         * @returns {model.CategoriesResponse} CategoriesResponse instance
         * @type {{
         *   (properties: model.CategoriesResponse.$Shape): model.CategoriesResponse & model.CategoriesResponse.$Shape;
         *   (properties?: model.CategoriesResponse.$Properties): model.CategoriesResponse;
         * }}
         */
        CategoriesResponse.create = function(properties) {
            return new CategoriesResponse(properties);
        };

        /**
         * Encodes the specified CategoriesResponse message. Does not implicitly {@link model.CategoriesResponse.verify|verify} messages.
         * @function encode
         * @memberof model.CategoriesResponse
         * @static
         * @param {model.CategoriesResponse.$Properties} message CategoriesResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CategoriesResponse.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.categories != null && message.categories.length)
                for (let i = 0; i < message.categories.length; ++i)
                    $root.model.Category.encode(message.categories[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified CategoriesResponse message, length delimited. Does not implicitly {@link model.CategoriesResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.CategoriesResponse
         * @static
         * @param {model.CategoriesResponse.$Properties} message CategoriesResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CategoriesResponse.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a CategoriesResponse message from the specified reader or buffer.
         * @function decode
         * @memberof model.CategoriesResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.CategoriesResponse & model.CategoriesResponse.$Shape} CategoriesResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CategoriesResponse.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.CategoriesResponse();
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
                        if (!(message.categories && message.categories.length))
                            message.categories = [];
                        message.categories.push($root.model.Category.decode(reader, reader.uint32(), $undefined, _depth + 1));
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
         * Decodes a CategoriesResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.CategoriesResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.CategoriesResponse & model.CategoriesResponse.$Shape} CategoriesResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CategoriesResponse.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CategoriesResponse message.
         * @function verify
         * @memberof model.CategoriesResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CategoriesResponse.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.categories != null && $Object.hasOwnProperty.call(message, "categories")) {
                if (!$Array.isArray(message.categories))
                    return "categories: array expected";
                for (let i = 0; i < message.categories.length; ++i) {
                    let error = $root.model.Category.verify(message.categories[i], _depth + 1);
                    if (error)
                        return "categories." + error;
                }
            }
            return null;
        };

        /**
         * Creates a CategoriesResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.CategoriesResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.CategoriesResponse} CategoriesResponse
         */
        CategoriesResponse.fromObject = function (object, _depth) {
            if (object instanceof $root.model.CategoriesResponse)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.CategoriesResponse: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.CategoriesResponse();
            if (object.categories) {
                if (!$Array.isArray(object.categories))
                    throw $TypeError(".model.CategoriesResponse.categories: array expected");
                message.categories = $Array(object.categories.length);
                for (let i = 0; i < object.categories.length; ++i) {
                    if (!$util.isObject(object.categories[i]))
                        throw $TypeError(".model.CategoriesResponse.categories: object expected");
                    message.categories[i] = $root.model.Category.fromObject(object.categories[i], _depth + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a CategoriesResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.CategoriesResponse
         * @static
         * @param {model.CategoriesResponse} message CategoriesResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CategoriesResponse.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.categories = [];
            if (message.categories && message.categories.length) {
                object.categories = $Array(message.categories.length);
                for (let j = 0; j < message.categories.length; ++j)
                    object.categories[j] = $root.model.Category.toObject(message.categories[j], options, _depth + 1);
            }
            return object;
        };

        /**
         * Converts this CategoriesResponse to JSON.
         * @function toJSON
         * @memberof model.CategoriesResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CategoriesResponse.prototype.toJSON = function() {
            return CategoriesResponse.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for CategoriesResponse
         * @function getTypeUrl
         * @memberof model.CategoriesResponse
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        CategoriesResponse.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.CategoriesResponse";
        };

        return CategoriesResponse;
    })();

    model.TagsResponse = (function() {

        /**
         * Properties of a TagsResponse.
         * @typedef {Object} model.TagsResponse.$Properties
         * @property {Array.<model.Tag.$Properties>|null} [tags] TagsResponse tags
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a TagsResponse.
         * @memberof model
         * @interface ITagsResponse
         * @augments model.TagsResponse.$Properties
         * @deprecated Use model.TagsResponse.$Properties instead.
         */

        /**
         * Shape of a TagsResponse.
         * @typedef {model.TagsResponse.$Properties} model.TagsResponse.$Shape
         */

        /**
         * Constructs a new TagsResponse.
         * @memberof model
         * @classdesc Represents a TagsResponse.
         * @constructor
         * @param {model.TagsResponse.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const TagsResponse = function (properties) {
            this.tags = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * TagsResponse tags.
         * @member {Array.<model.Tag.$Properties>} tags
         * @memberof model.TagsResponse
         * @instance
         */
        TagsResponse.prototype.tags = $util.emptyArray;

        /**
         * Creates a new TagsResponse instance using the specified properties.
         * @function create
         * @memberof model.TagsResponse
         * @static
         * @param {model.TagsResponse.$Properties=} [properties] Properties to set
         * @returns {model.TagsResponse} TagsResponse instance
         * @type {{
         *   (properties: model.TagsResponse.$Shape): model.TagsResponse & model.TagsResponse.$Shape;
         *   (properties?: model.TagsResponse.$Properties): model.TagsResponse;
         * }}
         */
        TagsResponse.create = function(properties) {
            return new TagsResponse(properties);
        };

        /**
         * Encodes the specified TagsResponse message. Does not implicitly {@link model.TagsResponse.verify|verify} messages.
         * @function encode
         * @memberof model.TagsResponse
         * @static
         * @param {model.TagsResponse.$Properties} message TagsResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TagsResponse.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.tags != null && message.tags.length)
                for (let i = 0; i < message.tags.length; ++i)
                    $root.model.Tag.encode(message.tags[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified TagsResponse message, length delimited. Does not implicitly {@link model.TagsResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.TagsResponse
         * @static
         * @param {model.TagsResponse.$Properties} message TagsResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TagsResponse.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a TagsResponse message from the specified reader or buffer.
         * @function decode
         * @memberof model.TagsResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.TagsResponse & model.TagsResponse.$Shape} TagsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TagsResponse.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.TagsResponse();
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
                        if (!(message.tags && message.tags.length))
                            message.tags = [];
                        message.tags.push($root.model.Tag.decode(reader, reader.uint32(), $undefined, _depth + 1));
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
         * Decodes a TagsResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.TagsResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.TagsResponse & model.TagsResponse.$Shape} TagsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TagsResponse.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TagsResponse message.
         * @function verify
         * @memberof model.TagsResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TagsResponse.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.tags != null && $Object.hasOwnProperty.call(message, "tags")) {
                if (!$Array.isArray(message.tags))
                    return "tags: array expected";
                for (let i = 0; i < message.tags.length; ++i) {
                    let error = $root.model.Tag.verify(message.tags[i], _depth + 1);
                    if (error)
                        return "tags." + error;
                }
            }
            return null;
        };

        /**
         * Creates a TagsResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.TagsResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.TagsResponse} TagsResponse
         */
        TagsResponse.fromObject = function (object, _depth) {
            if (object instanceof $root.model.TagsResponse)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.TagsResponse: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.TagsResponse();
            if (object.tags) {
                if (!$Array.isArray(object.tags))
                    throw $TypeError(".model.TagsResponse.tags: array expected");
                message.tags = $Array(object.tags.length);
                for (let i = 0; i < object.tags.length; ++i) {
                    if (!$util.isObject(object.tags[i]))
                        throw $TypeError(".model.TagsResponse.tags: object expected");
                    message.tags[i] = $root.model.Tag.fromObject(object.tags[i], _depth + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a TagsResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.TagsResponse
         * @static
         * @param {model.TagsResponse} message TagsResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TagsResponse.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.tags = [];
            if (message.tags && message.tags.length) {
                object.tags = $Array(message.tags.length);
                for (let j = 0; j < message.tags.length; ++j)
                    object.tags[j] = $root.model.Tag.toObject(message.tags[j], options, _depth + 1);
            }
            return object;
        };

        /**
         * Converts this TagsResponse to JSON.
         * @function toJSON
         * @memberof model.TagsResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TagsResponse.prototype.toJSON = function() {
            return TagsResponse.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for TagsResponse
         * @function getTypeUrl
         * @memberof model.TagsResponse
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        TagsResponse.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.TagsResponse";
        };

        return TagsResponse;
    })();

    model.IdentitiesResponse = (function() {

        /**
         * Properties of an IdentitiesResponse.
         * @typedef {Object} model.IdentitiesResponse.$Properties
         * @property {Array.<model.Identity.$Properties>|null} [identities] IdentitiesResponse identities
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an IdentitiesResponse.
         * @memberof model
         * @interface IIdentitiesResponse
         * @augments model.IdentitiesResponse.$Properties
         * @deprecated Use model.IdentitiesResponse.$Properties instead.
         */

        /**
         * Shape of an IdentitiesResponse.
         * @typedef {model.IdentitiesResponse.$Properties} model.IdentitiesResponse.$Shape
         */

        /**
         * Constructs a new IdentitiesResponse.
         * @memberof model
         * @classdesc Represents an IdentitiesResponse.
         * @constructor
         * @param {model.IdentitiesResponse.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const IdentitiesResponse = function (properties) {
            this.identities = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * IdentitiesResponse identities.
         * @member {Array.<model.Identity.$Properties>} identities
         * @memberof model.IdentitiesResponse
         * @instance
         */
        IdentitiesResponse.prototype.identities = $util.emptyArray;

        /**
         * Creates a new IdentitiesResponse instance using the specified properties.
         * @function create
         * @memberof model.IdentitiesResponse
         * @static
         * @param {model.IdentitiesResponse.$Properties=} [properties] Properties to set
         * @returns {model.IdentitiesResponse} IdentitiesResponse instance
         * @type {{
         *   (properties: model.IdentitiesResponse.$Shape): model.IdentitiesResponse & model.IdentitiesResponse.$Shape;
         *   (properties?: model.IdentitiesResponse.$Properties): model.IdentitiesResponse;
         * }}
         */
        IdentitiesResponse.create = function(properties) {
            return new IdentitiesResponse(properties);
        };

        /**
         * Encodes the specified IdentitiesResponse message. Does not implicitly {@link model.IdentitiesResponse.verify|verify} messages.
         * @function encode
         * @memberof model.IdentitiesResponse
         * @static
         * @param {model.IdentitiesResponse.$Properties} message IdentitiesResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IdentitiesResponse.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.identities != null && message.identities.length)
                for (let i = 0; i < message.identities.length; ++i)
                    $root.model.Identity.encode(message.identities[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified IdentitiesResponse message, length delimited. Does not implicitly {@link model.IdentitiesResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.IdentitiesResponse
         * @static
         * @param {model.IdentitiesResponse.$Properties} message IdentitiesResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        IdentitiesResponse.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an IdentitiesResponse message from the specified reader or buffer.
         * @function decode
         * @memberof model.IdentitiesResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.IdentitiesResponse & model.IdentitiesResponse.$Shape} IdentitiesResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IdentitiesResponse.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.IdentitiesResponse();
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
                        if (!(message.identities && message.identities.length))
                            message.identities = [];
                        message.identities.push($root.model.Identity.decode(reader, reader.uint32(), $undefined, _depth + 1));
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
         * Decodes an IdentitiesResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.IdentitiesResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.IdentitiesResponse & model.IdentitiesResponse.$Shape} IdentitiesResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        IdentitiesResponse.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an IdentitiesResponse message.
         * @function verify
         * @memberof model.IdentitiesResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        IdentitiesResponse.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.identities != null && $Object.hasOwnProperty.call(message, "identities")) {
                if (!$Array.isArray(message.identities))
                    return "identities: array expected";
                for (let i = 0; i < message.identities.length; ++i) {
                    let error = $root.model.Identity.verify(message.identities[i], _depth + 1);
                    if (error)
                        return "identities." + error;
                }
            }
            return null;
        };

        /**
         * Creates an IdentitiesResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.IdentitiesResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.IdentitiesResponse} IdentitiesResponse
         */
        IdentitiesResponse.fromObject = function (object, _depth) {
            if (object instanceof $root.model.IdentitiesResponse)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.IdentitiesResponse: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.IdentitiesResponse();
            if (object.identities) {
                if (!$Array.isArray(object.identities))
                    throw $TypeError(".model.IdentitiesResponse.identities: array expected");
                message.identities = $Array(object.identities.length);
                for (let i = 0; i < object.identities.length; ++i) {
                    if (!$util.isObject(object.identities[i]))
                        throw $TypeError(".model.IdentitiesResponse.identities: object expected");
                    message.identities[i] = $root.model.Identity.fromObject(object.identities[i], _depth + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from an IdentitiesResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.IdentitiesResponse
         * @static
         * @param {model.IdentitiesResponse} message IdentitiesResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        IdentitiesResponse.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.identities = [];
            if (message.identities && message.identities.length) {
                object.identities = $Array(message.identities.length);
                for (let j = 0; j < message.identities.length; ++j)
                    object.identities[j] = $root.model.Identity.toObject(message.identities[j], options, _depth + 1);
            }
            return object;
        };

        /**
         * Converts this IdentitiesResponse to JSON.
         * @function toJSON
         * @memberof model.IdentitiesResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        IdentitiesResponse.prototype.toJSON = function() {
            return IdentitiesResponse.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for IdentitiesResponse
         * @function getTypeUrl
         * @memberof model.IdentitiesResponse
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        IdentitiesResponse.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.IdentitiesResponse";
        };

        return IdentitiesResponse;
    })();

    model.Notification = (function() {

        /**
         * Properties of a Notification.
         * @typedef {Object} model.Notification.$Properties
         * @property {model.Model.$Properties|null} [model] Notification model
         * @property {number|Long|null} [userId] Notification userId
         * @property {model.NotificationType|null} [type] Notification type
         * @property {model.UInt64Value.$Properties|null} [sourceId] Notification sourceId
         * @property {model.Any.$Properties|null} [source] Notification source
         * @property {string|null} [message] Notification message
         * @property {number|Long|null} [count] Notification count
         * @property {boolean|null} [hasRead] Notification hasRead
         * @property {model.User.$Properties|null} [user] Notification user
         * @property {model.UInt64Value.$Properties|null} [targetId] Notification targetId
         * @property {number|Long|null} [lastUpdateAt] Notification lastUpdateAt
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a Notification.
         * @memberof model
         * @interface INotification
         * @augments model.Notification.$Properties
         * @deprecated Use model.Notification.$Properties instead.
         */

        /**
         * Shape of a Notification.
         * @typedef {model.Notification.$Properties} model.Notification.$Shape
         */

        /**
         * Constructs a new Notification.
         * @memberof model
         * @classdesc Represents a Notification.
         * @constructor
         * @param {model.Notification.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Notification = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Notification model.
         * @member {model.Model.$Properties|null|undefined} model
         * @memberof model.Notification
         * @instance
         */
        Notification.prototype.model = null;

        /**
         * Notification userId.
         * @member {number|Long} userId
         * @memberof model.Notification
         * @instance
         */
        Notification.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Notification type.
         * @member {model.NotificationType} type
         * @memberof model.Notification
         * @instance
         */
        Notification.prototype.type = 0;

        /**
         * Notification sourceId.
         * @member {model.UInt64Value.$Properties|null|undefined} sourceId
         * @memberof model.Notification
         * @instance
         */
        Notification.prototype.sourceId = null;

        /**
         * Notification source.
         * @member {model.Any.$Properties|null|undefined} source
         * @memberof model.Notification
         * @instance
         */
        Notification.prototype.source = null;

        /**
         * Notification message.
         * @member {string} message
         * @memberof model.Notification
         * @instance
         */
        Notification.prototype.message = "";

        /**
         * Notification count.
         * @member {number|Long} count
         * @memberof model.Notification
         * @instance
         */
        Notification.prototype.count = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Notification hasRead.
         * @member {boolean} hasRead
         * @memberof model.Notification
         * @instance
         */
        Notification.prototype.hasRead = false;

        /**
         * Notification user.
         * @member {model.User.$Properties|null|undefined} user
         * @memberof model.Notification
         * @instance
         */
        Notification.prototype.user = null;

        /**
         * Notification targetId.
         * @member {model.UInt64Value.$Properties|null|undefined} targetId
         * @memberof model.Notification
         * @instance
         */
        Notification.prototype.targetId = null;

        /**
         * Notification lastUpdateAt.
         * @member {number|Long} lastUpdateAt
         * @memberof model.Notification
         * @instance
         */
        Notification.prototype.lastUpdateAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new Notification instance using the specified properties.
         * @function create
         * @memberof model.Notification
         * @static
         * @param {model.Notification.$Properties=} [properties] Properties to set
         * @returns {model.Notification} Notification instance
         * @type {{
         *   (properties: model.Notification.$Shape): model.Notification & model.Notification.$Shape;
         *   (properties?: model.Notification.$Properties): model.Notification;
         * }}
         */
        Notification.create = function(properties) {
            return new Notification(properties);
        };

        /**
         * Encodes the specified Notification message. Does not implicitly {@link model.Notification.verify|verify} messages.
         * @function encode
         * @memberof model.Notification
         * @static
         * @param {model.Notification.$Properties} message Notification message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Notification.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                $root.model.Model.encode(message.model, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId") && (typeof message.userId === "object" ? message.userId.low || message.userId.high : message.userId !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.userId);
            if (message.type != null && $Object.hasOwnProperty.call(message, "type") && message.type !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.type);
            if (message.sourceId != null && $Object.hasOwnProperty.call(message, "sourceId"))
                $root.model.UInt64Value.encode(message.sourceId, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
            if (message.source != null && $Object.hasOwnProperty.call(message, "source"))
                $root.model.Any.encode(message.source, writer.uint32(/* id 5, wireType 2 =*/42).fork(), _depth + 1).ldelim();
            if (message.message != null && $Object.hasOwnProperty.call(message, "message") && message.message !== "")
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.message);
            if (message.count != null && $Object.hasOwnProperty.call(message, "count") && (typeof message.count === "object" ? message.count.low || message.count.high : message.count !== 0))
                writer.uint32(/* id 7, wireType 0 =*/56).uint64(message.count);
            if (message.hasRead != null && $Object.hasOwnProperty.call(message, "hasRead") && message.hasRead !== false)
                writer.uint32(/* id 8, wireType 0 =*/64).bool(message.hasRead);
            if (message.user != null && $Object.hasOwnProperty.call(message, "user"))
                $root.model.User.encode(message.user, writer.uint32(/* id 9, wireType 2 =*/74).fork(), _depth + 1).ldelim();
            if (message.targetId != null && $Object.hasOwnProperty.call(message, "targetId"))
                $root.model.UInt64Value.encode(message.targetId, writer.uint32(/* id 10, wireType 2 =*/82).fork(), _depth + 1).ldelim();
            if (message.lastUpdateAt != null && $Object.hasOwnProperty.call(message, "lastUpdateAt") && (typeof message.lastUpdateAt === "object" ? message.lastUpdateAt.low || message.lastUpdateAt.high : message.lastUpdateAt !== 0))
                writer.uint32(/* id 11, wireType 0 =*/88).int64(message.lastUpdateAt);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Notification message, length delimited. Does not implicitly {@link model.Notification.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.Notification
         * @static
         * @param {model.Notification.$Properties} message Notification message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Notification.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a Notification message from the specified reader or buffer.
         * @function decode
         * @memberof model.Notification
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.Notification & model.Notification.$Shape} Notification
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Notification.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.Notification();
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
                        message.model = $root.model.Model.decode(reader, reader.uint32(), $undefined, _depth + 1, message.model);
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.userId = value;
                        else
                            delete message.userId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.type = value;
                        else
                            delete message.type;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        message.sourceId = $root.model.UInt64Value.decode(reader, reader.uint32(), $undefined, _depth + 1, message.sourceId);
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        message.source = $root.model.Any.decode(reader, reader.uint32(), $undefined, _depth + 1, message.source);
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.message = value;
                        else
                            delete message.message;
                        continue;
                    }
                case 7: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.count = value;
                        else
                            delete message.count;
                        continue;
                    }
                case 8: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.hasRead = value;
                        else
                            delete message.hasRead;
                        continue;
                    }
                case 9: {
                        if (wireType !== 2)
                            break;
                        message.user = $root.model.User.decode(reader, reader.uint32(), $undefined, _depth + 1, message.user);
                        continue;
                    }
                case 10: {
                        if (wireType !== 2)
                            break;
                        message.targetId = $root.model.UInt64Value.decode(reader, reader.uint32(), $undefined, _depth + 1, message.targetId);
                        continue;
                    }
                case 11: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.lastUpdateAt = value;
                        else
                            delete message.lastUpdateAt;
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
         * Decodes a Notification message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.Notification
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.Notification & model.Notification.$Shape} Notification
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Notification.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Notification message.
         * @function verify
         * @memberof model.Notification
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Notification.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.model != null && $Object.hasOwnProperty.call(message, "model")) {
                let error = $root.model.Model.verify(message.model, _depth + 1);
                if (error)
                    return "model." + error;
            }
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                if (typeof message.type !== "number" || (message.type | 0) !== message.type)
                    return "type: enum value expected";
            if (message.sourceId != null && $Object.hasOwnProperty.call(message, "sourceId")) {
                let error = $root.model.UInt64Value.verify(message.sourceId, _depth + 1);
                if (error)
                    return "sourceId." + error;
            }
            if (message.source != null && $Object.hasOwnProperty.call(message, "source")) {
                let error = $root.model.Any.verify(message.source, _depth + 1);
                if (error)
                    return "source." + error;
            }
            if (message.message != null && $Object.hasOwnProperty.call(message, "message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            if (message.count != null && $Object.hasOwnProperty.call(message, "count"))
                if (!$util.isInteger(message.count) && !(message.count && $util.isInteger(message.count.low) && $util.isInteger(message.count.high)))
                    return "count: integer|Long expected";
            if (message.hasRead != null && $Object.hasOwnProperty.call(message, "hasRead"))
                if (typeof message.hasRead !== "boolean")
                    return "hasRead: boolean expected";
            if (message.user != null && $Object.hasOwnProperty.call(message, "user")) {
                let error = $root.model.User.verify(message.user, _depth + 1);
                if (error)
                    return "user." + error;
            }
            if (message.targetId != null && $Object.hasOwnProperty.call(message, "targetId")) {
                let error = $root.model.UInt64Value.verify(message.targetId, _depth + 1);
                if (error)
                    return "targetId." + error;
            }
            if (message.lastUpdateAt != null && $Object.hasOwnProperty.call(message, "lastUpdateAt"))
                if (!$util.isInteger(message.lastUpdateAt) && !(message.lastUpdateAt && $util.isInteger(message.lastUpdateAt.low) && $util.isInteger(message.lastUpdateAt.high)))
                    return "lastUpdateAt: integer|Long expected";
            return null;
        };

        /**
         * Creates a Notification message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.Notification
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.Notification} Notification
         */
        Notification.fromObject = function (object, _depth) {
            if (object instanceof $root.model.Notification)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.Notification: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.Notification();
            if (object.model != null) {
                if (!$util.isObject(object.model))
                    throw $TypeError(".model.Notification.model: object expected");
                message.model = $root.model.Model.fromObject(object.model, _depth + 1);
            }
            if (object.userId != null)
                if (typeof object.userId === "object" ? object.userId.low || object.userId.high : $Number(object.userId) !== 0)
                    if ($util.Long)
                        message.userId = $util.Long.fromValue(object.userId, true);
                    else if (typeof object.userId === "string")
                        message.userId = $parseInt(object.userId, 10);
                    else if (typeof object.userId === "number")
                        message.userId = object.userId;
                    else if (typeof object.userId === "object")
                        message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber(true);
            if (object.type !== 0 && (typeof object.type !== "string" || $root.model.NotificationType[object.type] !== 0))
                switch (object.type) {
                case "THREADREPLIED":
                case 0:
                    message.type = 0;
                    break;
                case "POSTREPLIED":
                case 1:
                    message.type = 1;
                    break;
                case "SYSTEM":
                case 2:
                    message.type = 2;
                    break;
                default:
                    if (typeof object.type === "number" && (object.type | 0) === object.type)
                        message.type = object.type;
                }
            if (object.sourceId != null) {
                if (!$util.isObject(object.sourceId))
                    throw $TypeError(".model.Notification.sourceId: object expected");
                message.sourceId = $root.model.UInt64Value.fromObject(object.sourceId, _depth + 1);
            }
            if (object.source != null) {
                if (!$util.isObject(object.source))
                    throw $TypeError(".model.Notification.source: object expected");
                message.source = $root.model.Any.fromObject(object.source, _depth + 1);
            }
            if (object.message != null)
                if (typeof object.message !== "string" || object.message.length)
                    message.message = $String(object.message);
            if (object.count != null)
                if (typeof object.count === "object" ? object.count.low || object.count.high : $Number(object.count) !== 0)
                    if ($util.Long)
                        message.count = $util.Long.fromValue(object.count, true);
                    else if (typeof object.count === "string")
                        message.count = $parseInt(object.count, 10);
                    else if (typeof object.count === "number")
                        message.count = object.count;
                    else if (typeof object.count === "object")
                        message.count = new $util.LongBits(object.count.low >>> 0, object.count.high >>> 0).toNumber(true);
            if (object.hasRead != null)
                if (object.hasRead)
                    message.hasRead = $Boolean(object.hasRead);
            if (object.user != null) {
                if (!$util.isObject(object.user))
                    throw $TypeError(".model.Notification.user: object expected");
                message.user = $root.model.User.fromObject(object.user, _depth + 1);
            }
            if (object.targetId != null) {
                if (!$util.isObject(object.targetId))
                    throw $TypeError(".model.Notification.targetId: object expected");
                message.targetId = $root.model.UInt64Value.fromObject(object.targetId, _depth + 1);
            }
            if (object.lastUpdateAt != null)
                if (typeof object.lastUpdateAt === "object" ? object.lastUpdateAt.low || object.lastUpdateAt.high : $Number(object.lastUpdateAt) !== 0)
                    if ($util.Long)
                        message.lastUpdateAt = $util.Long.fromValue(object.lastUpdateAt, false);
                    else if (typeof object.lastUpdateAt === "string")
                        message.lastUpdateAt = $parseInt(object.lastUpdateAt, 10);
                    else if (typeof object.lastUpdateAt === "number")
                        message.lastUpdateAt = object.lastUpdateAt;
                    else if (typeof object.lastUpdateAt === "object")
                        message.lastUpdateAt = new $util.LongBits(object.lastUpdateAt.low >>> 0, object.lastUpdateAt.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a Notification message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.Notification
         * @static
         * @param {model.Notification} message Notification
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Notification.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.model = null;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.userId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.userId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.type = options.enums === $String ? "THREADREPLIED" : 0;
                object.sourceId = null;
                object.source = null;
                object.message = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.count = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.count = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.hasRead = false;
                object.user = null;
                object.targetId = null;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.lastUpdateAt = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.lastUpdateAt = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                object.model = $root.model.Model.toObject(message.model, options, _depth + 1);
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.userId = typeof message.userId === "number" ? $BigInt(message.userId) : $util.Long.fromBits(message.userId.low >>> 0, message.userId.high >>> 0, true).toBigInt();
                else if (typeof message.userId === "number")
                    object.userId = options.longs === $String ? $String(message.userId) : message.userId;
                else
                    object.userId = options.longs === $String ? $util.Long.prototype.toString.call(message.userId) : options.longs === $Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber(true) : message.userId;
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                object.type = options.enums === $String ? $root.model.NotificationType[message.type] === $undefined ? message.type : $root.model.NotificationType[message.type] : message.type;
            if (message.sourceId != null && $Object.hasOwnProperty.call(message, "sourceId"))
                object.sourceId = $root.model.UInt64Value.toObject(message.sourceId, options, _depth + 1);
            if (message.source != null && $Object.hasOwnProperty.call(message, "source"))
                object.source = $root.model.Any.toObject(message.source, options, _depth + 1);
            if (message.message != null && $Object.hasOwnProperty.call(message, "message"))
                object.message = message.message;
            if (message.count != null && $Object.hasOwnProperty.call(message, "count"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.count = typeof message.count === "number" ? $BigInt(message.count) : $util.Long.fromBits(message.count.low >>> 0, message.count.high >>> 0, true).toBigInt();
                else if (typeof message.count === "number")
                    object.count = options.longs === $String ? $String(message.count) : message.count;
                else
                    object.count = options.longs === $String ? $util.Long.prototype.toString.call(message.count) : options.longs === $Number ? new $util.LongBits(message.count.low >>> 0, message.count.high >>> 0).toNumber(true) : message.count;
            if (message.hasRead != null && $Object.hasOwnProperty.call(message, "hasRead"))
                object.hasRead = message.hasRead;
            if (message.user != null && $Object.hasOwnProperty.call(message, "user"))
                object.user = $root.model.User.toObject(message.user, options, _depth + 1);
            if (message.targetId != null && $Object.hasOwnProperty.call(message, "targetId"))
                object.targetId = $root.model.UInt64Value.toObject(message.targetId, options, _depth + 1);
            if (message.lastUpdateAt != null && $Object.hasOwnProperty.call(message, "lastUpdateAt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.lastUpdateAt = typeof message.lastUpdateAt === "number" ? $BigInt(message.lastUpdateAt) : $util.Long.fromBits(message.lastUpdateAt.low >>> 0, message.lastUpdateAt.high >>> 0, false).toBigInt();
                else if (typeof message.lastUpdateAt === "number")
                    object.lastUpdateAt = options.longs === $String ? $String(message.lastUpdateAt) : message.lastUpdateAt;
                else
                    object.lastUpdateAt = options.longs === $String ? $util.Long.prototype.toString.call(message.lastUpdateAt) : options.longs === $Number ? new $util.LongBits(message.lastUpdateAt.low >>> 0, message.lastUpdateAt.high >>> 0).toNumber() : message.lastUpdateAt;
            return object;
        };

        /**
         * Converts this Notification to JSON.
         * @function toJSON
         * @memberof model.Notification
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Notification.prototype.toJSON = function() {
            return Notification.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Notification
         * @function getTypeUrl
         * @memberof model.Notification
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Notification.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.Notification";
        };

        return Notification;
    })();

    model.NotificationResponse = (function() {

        /**
         * Properties of a NotificationResponse.
         * @typedef {Object} model.NotificationResponse.$Properties
         * @property {Array.<model.Notification.$Properties>|null} [notifications] NotificationResponse notifications
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a NotificationResponse.
         * @memberof model
         * @interface INotificationResponse
         * @augments model.NotificationResponse.$Properties
         * @deprecated Use model.NotificationResponse.$Properties instead.
         */

        /**
         * Shape of a NotificationResponse.
         * @typedef {model.NotificationResponse.$Properties} model.NotificationResponse.$Shape
         */

        /**
         * Constructs a new NotificationResponse.
         * @memberof model
         * @classdesc Represents a NotificationResponse.
         * @constructor
         * @param {model.NotificationResponse.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const NotificationResponse = function (properties) {
            this.notifications = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * NotificationResponse notifications.
         * @member {Array.<model.Notification.$Properties>} notifications
         * @memberof model.NotificationResponse
         * @instance
         */
        NotificationResponse.prototype.notifications = $util.emptyArray;

        /**
         * Creates a new NotificationResponse instance using the specified properties.
         * @function create
         * @memberof model.NotificationResponse
         * @static
         * @param {model.NotificationResponse.$Properties=} [properties] Properties to set
         * @returns {model.NotificationResponse} NotificationResponse instance
         * @type {{
         *   (properties: model.NotificationResponse.$Shape): model.NotificationResponse & model.NotificationResponse.$Shape;
         *   (properties?: model.NotificationResponse.$Properties): model.NotificationResponse;
         * }}
         */
        NotificationResponse.create = function(properties) {
            return new NotificationResponse(properties);
        };

        /**
         * Encodes the specified NotificationResponse message. Does not implicitly {@link model.NotificationResponse.verify|verify} messages.
         * @function encode
         * @memberof model.NotificationResponse
         * @static
         * @param {model.NotificationResponse.$Properties} message NotificationResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        NotificationResponse.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.notifications != null && message.notifications.length)
                for (let i = 0; i < message.notifications.length; ++i)
                    $root.model.Notification.encode(message.notifications[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified NotificationResponse message, length delimited. Does not implicitly {@link model.NotificationResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.NotificationResponse
         * @static
         * @param {model.NotificationResponse.$Properties} message NotificationResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        NotificationResponse.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a NotificationResponse message from the specified reader or buffer.
         * @function decode
         * @memberof model.NotificationResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.NotificationResponse & model.NotificationResponse.$Shape} NotificationResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        NotificationResponse.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.NotificationResponse();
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
                        if (!(message.notifications && message.notifications.length))
                            message.notifications = [];
                        message.notifications.push($root.model.Notification.decode(reader, reader.uint32(), $undefined, _depth + 1));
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
         * Decodes a NotificationResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.NotificationResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.NotificationResponse & model.NotificationResponse.$Shape} NotificationResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        NotificationResponse.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a NotificationResponse message.
         * @function verify
         * @memberof model.NotificationResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        NotificationResponse.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.notifications != null && $Object.hasOwnProperty.call(message, "notifications")) {
                if (!$Array.isArray(message.notifications))
                    return "notifications: array expected";
                for (let i = 0; i < message.notifications.length; ++i) {
                    let error = $root.model.Notification.verify(message.notifications[i], _depth + 1);
                    if (error)
                        return "notifications." + error;
                }
            }
            return null;
        };

        /**
         * Creates a NotificationResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.NotificationResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.NotificationResponse} NotificationResponse
         */
        NotificationResponse.fromObject = function (object, _depth) {
            if (object instanceof $root.model.NotificationResponse)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.NotificationResponse: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.NotificationResponse();
            if (object.notifications) {
                if (!$Array.isArray(object.notifications))
                    throw $TypeError(".model.NotificationResponse.notifications: array expected");
                message.notifications = $Array(object.notifications.length);
                for (let i = 0; i < object.notifications.length; ++i) {
                    if (!$util.isObject(object.notifications[i]))
                        throw $TypeError(".model.NotificationResponse.notifications: object expected");
                    message.notifications[i] = $root.model.Notification.fromObject(object.notifications[i], _depth + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a NotificationResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.NotificationResponse
         * @static
         * @param {model.NotificationResponse} message NotificationResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        NotificationResponse.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.notifications = [];
            if (message.notifications && message.notifications.length) {
                object.notifications = $Array(message.notifications.length);
                for (let j = 0; j < message.notifications.length; ++j)
                    object.notifications[j] = $root.model.Notification.toObject(message.notifications[j], options, _depth + 1);
            }
            return object;
        };

        /**
         * Converts this NotificationResponse to JSON.
         * @function toJSON
         * @memberof model.NotificationResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        NotificationResponse.prototype.toJSON = function() {
            return NotificationResponse.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for NotificationResponse
         * @function getTypeUrl
         * @memberof model.NotificationResponse
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        NotificationResponse.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.NotificationResponse";
        };

        return NotificationResponse;
    })();

    model.CountReply = (function() {

        /**
         * Properties of a CountReply.
         * @typedef {Object} model.CountReply.$Properties
         * @property {number|Long|null} [count] CountReply count
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a CountReply.
         * @memberof model
         * @interface ICountReply
         * @augments model.CountReply.$Properties
         * @deprecated Use model.CountReply.$Properties instead.
         */

        /**
         * Shape of a CountReply.
         * @typedef {model.CountReply.$Properties} model.CountReply.$Shape
         */

        /**
         * Constructs a new CountReply.
         * @memberof model
         * @classdesc Represents a CountReply.
         * @constructor
         * @param {model.CountReply.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const CountReply = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * CountReply count.
         * @member {number|Long} count
         * @memberof model.CountReply
         * @instance
         */
        CountReply.prototype.count = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Creates a new CountReply instance using the specified properties.
         * @function create
         * @memberof model.CountReply
         * @static
         * @param {model.CountReply.$Properties=} [properties] Properties to set
         * @returns {model.CountReply} CountReply instance
         * @type {{
         *   (properties: model.CountReply.$Shape): model.CountReply & model.CountReply.$Shape;
         *   (properties?: model.CountReply.$Properties): model.CountReply;
         * }}
         */
        CountReply.create = function(properties) {
            return new CountReply(properties);
        };

        /**
         * Encodes the specified CountReply message. Does not implicitly {@link model.CountReply.verify|verify} messages.
         * @function encode
         * @memberof model.CountReply
         * @static
         * @param {model.CountReply.$Properties} message CountReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CountReply.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.count != null && $Object.hasOwnProperty.call(message, "count") && (typeof message.count === "object" ? message.count.low || message.count.high : message.count !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.count);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified CountReply message, length delimited. Does not implicitly {@link model.CountReply.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.CountReply
         * @static
         * @param {model.CountReply.$Properties} message CountReply message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CountReply.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a CountReply message from the specified reader or buffer.
         * @function decode
         * @memberof model.CountReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.CountReply & model.CountReply.$Shape} CountReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CountReply.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.CountReply();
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
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.count = value;
                        else
                            delete message.count;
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
         * Decodes a CountReply message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.CountReply
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.CountReply & model.CountReply.$Shape} CountReply
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CountReply.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CountReply message.
         * @function verify
         * @memberof model.CountReply
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CountReply.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.count != null && $Object.hasOwnProperty.call(message, "count"))
                if (!$util.isInteger(message.count) && !(message.count && $util.isInteger(message.count.low) && $util.isInteger(message.count.high)))
                    return "count: integer|Long expected";
            return null;
        };

        /**
         * Creates a CountReply message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.CountReply
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.CountReply} CountReply
         */
        CountReply.fromObject = function (object, _depth) {
            if (object instanceof $root.model.CountReply)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.CountReply: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.CountReply();
            if (object.count != null)
                if (typeof object.count === "object" ? object.count.low || object.count.high : $Number(object.count) !== 0)
                    if ($util.Long)
                        message.count = $util.Long.fromValue(object.count, true);
                    else if (typeof object.count === "string")
                        message.count = $parseInt(object.count, 10);
                    else if (typeof object.count === "number")
                        message.count = object.count;
                    else if (typeof object.count === "object")
                        message.count = new $util.LongBits(object.count.low >>> 0, object.count.high >>> 0).toNumber(true);
            return message;
        };

        /**
         * Creates a plain object from a CountReply message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.CountReply
         * @static
         * @param {model.CountReply} message CountReply
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CountReply.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.count = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.count = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            if (message.count != null && $Object.hasOwnProperty.call(message, "count"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.count = typeof message.count === "number" ? $BigInt(message.count) : $util.Long.fromBits(message.count.low >>> 0, message.count.high >>> 0, true).toBigInt();
                else if (typeof message.count === "number")
                    object.count = options.longs === $String ? $String(message.count) : message.count;
                else
                    object.count = options.longs === $String ? $util.Long.prototype.toString.call(message.count) : options.longs === $Number ? new $util.LongBits(message.count.low >>> 0, message.count.high >>> 0).toNumber(true) : message.count;
            return object;
        };

        /**
         * Converts this CountReply to JSON.
         * @function toJSON
         * @memberof model.CountReply
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CountReply.prototype.toJSON = function() {
            return CountReply.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for CountReply
         * @function getTypeUrl
         * @memberof model.CountReply
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        CountReply.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.CountReply";
        };

        return CountReply;
    })();

    model.QuotaResponse = (function() {

        /**
         * Properties of a QuotaResponse.
         * @typedef {Object} model.QuotaResponse.$Properties
         * @property {number|Long|null} [monthlyRemain] QuotaResponse monthlyRemain
         * @property {number|Long|null} [remain] QuotaResponse remain
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a QuotaResponse.
         * @memberof model
         * @interface IQuotaResponse
         * @augments model.QuotaResponse.$Properties
         * @deprecated Use model.QuotaResponse.$Properties instead.
         */

        /**
         * Shape of a QuotaResponse.
         * @typedef {model.QuotaResponse.$Properties} model.QuotaResponse.$Shape
         */

        /**
         * Constructs a new QuotaResponse.
         * @memberof model
         * @classdesc Represents a QuotaResponse.
         * @constructor
         * @param {model.QuotaResponse.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const QuotaResponse = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * QuotaResponse monthlyRemain.
         * @member {number|Long} monthlyRemain
         * @memberof model.QuotaResponse
         * @instance
         */
        QuotaResponse.prototype.monthlyRemain = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * QuotaResponse remain.
         * @member {number|Long} remain
         * @memberof model.QuotaResponse
         * @instance
         */
        QuotaResponse.prototype.remain = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Creates a new QuotaResponse instance using the specified properties.
         * @function create
         * @memberof model.QuotaResponse
         * @static
         * @param {model.QuotaResponse.$Properties=} [properties] Properties to set
         * @returns {model.QuotaResponse} QuotaResponse instance
         * @type {{
         *   (properties: model.QuotaResponse.$Shape): model.QuotaResponse & model.QuotaResponse.$Shape;
         *   (properties?: model.QuotaResponse.$Properties): model.QuotaResponse;
         * }}
         */
        QuotaResponse.create = function(properties) {
            return new QuotaResponse(properties);
        };

        /**
         * Encodes the specified QuotaResponse message. Does not implicitly {@link model.QuotaResponse.verify|verify} messages.
         * @function encode
         * @memberof model.QuotaResponse
         * @static
         * @param {model.QuotaResponse.$Properties} message QuotaResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuotaResponse.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.monthlyRemain != null && $Object.hasOwnProperty.call(message, "monthlyRemain") && (typeof message.monthlyRemain === "object" ? message.monthlyRemain.low || message.monthlyRemain.high : message.monthlyRemain !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.monthlyRemain);
            if (message.remain != null && $Object.hasOwnProperty.call(message, "remain") && (typeof message.remain === "object" ? message.remain.low || message.remain.high : message.remain !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.remain);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified QuotaResponse message, length delimited. Does not implicitly {@link model.QuotaResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.QuotaResponse
         * @static
         * @param {model.QuotaResponse.$Properties} message QuotaResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuotaResponse.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a QuotaResponse message from the specified reader or buffer.
         * @function decode
         * @memberof model.QuotaResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.QuotaResponse & model.QuotaResponse.$Shape} QuotaResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuotaResponse.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.QuotaResponse();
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
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.monthlyRemain = value;
                        else
                            delete message.monthlyRemain;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.remain = value;
                        else
                            delete message.remain;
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
         * Decodes a QuotaResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.QuotaResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.QuotaResponse & model.QuotaResponse.$Shape} QuotaResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuotaResponse.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a QuotaResponse message.
         * @function verify
         * @memberof model.QuotaResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        QuotaResponse.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.monthlyRemain != null && $Object.hasOwnProperty.call(message, "monthlyRemain"))
                if (!$util.isInteger(message.monthlyRemain) && !(message.monthlyRemain && $util.isInteger(message.monthlyRemain.low) && $util.isInteger(message.monthlyRemain.high)))
                    return "monthlyRemain: integer|Long expected";
            if (message.remain != null && $Object.hasOwnProperty.call(message, "remain"))
                if (!$util.isInteger(message.remain) && !(message.remain && $util.isInteger(message.remain.low) && $util.isInteger(message.remain.high)))
                    return "remain: integer|Long expected";
            return null;
        };

        /**
         * Creates a QuotaResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.QuotaResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.QuotaResponse} QuotaResponse
         */
        QuotaResponse.fromObject = function (object, _depth) {
            if (object instanceof $root.model.QuotaResponse)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.QuotaResponse: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.QuotaResponse();
            if (object.monthlyRemain != null)
                if (typeof object.monthlyRemain === "object" ? object.monthlyRemain.low || object.monthlyRemain.high : $Number(object.monthlyRemain) !== 0)
                    if ($util.Long)
                        message.monthlyRemain = $util.Long.fromValue(object.monthlyRemain, true);
                    else if (typeof object.monthlyRemain === "string")
                        message.monthlyRemain = $parseInt(object.monthlyRemain, 10);
                    else if (typeof object.monthlyRemain === "number")
                        message.monthlyRemain = object.monthlyRemain;
                    else if (typeof object.monthlyRemain === "object")
                        message.monthlyRemain = new $util.LongBits(object.monthlyRemain.low >>> 0, object.monthlyRemain.high >>> 0).toNumber(true);
            if (object.remain != null)
                if (typeof object.remain === "object" ? object.remain.low || object.remain.high : $Number(object.remain) !== 0)
                    if ($util.Long)
                        message.remain = $util.Long.fromValue(object.remain, true);
                    else if (typeof object.remain === "string")
                        message.remain = $parseInt(object.remain, 10);
                    else if (typeof object.remain === "number")
                        message.remain = object.remain;
                    else if (typeof object.remain === "object")
                        message.remain = new $util.LongBits(object.remain.low >>> 0, object.remain.high >>> 0).toNumber(true);
            return message;
        };

        /**
         * Creates a plain object from a QuotaResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.QuotaResponse
         * @static
         * @param {model.QuotaResponse} message QuotaResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        QuotaResponse.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.monthlyRemain = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.monthlyRemain = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.remain = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.remain = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.monthlyRemain != null && $Object.hasOwnProperty.call(message, "monthlyRemain"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.monthlyRemain = typeof message.monthlyRemain === "number" ? $BigInt(message.monthlyRemain) : $util.Long.fromBits(message.monthlyRemain.low >>> 0, message.monthlyRemain.high >>> 0, true).toBigInt();
                else if (typeof message.monthlyRemain === "number")
                    object.monthlyRemain = options.longs === $String ? $String(message.monthlyRemain) : message.monthlyRemain;
                else
                    object.monthlyRemain = options.longs === $String ? $util.Long.prototype.toString.call(message.monthlyRemain) : options.longs === $Number ? new $util.LongBits(message.monthlyRemain.low >>> 0, message.monthlyRemain.high >>> 0).toNumber(true) : message.monthlyRemain;
            if (message.remain != null && $Object.hasOwnProperty.call(message, "remain"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.remain = typeof message.remain === "number" ? $BigInt(message.remain) : $util.Long.fromBits(message.remain.low >>> 0, message.remain.high >>> 0, true).toBigInt();
                else if (typeof message.remain === "number")
                    object.remain = options.longs === $String ? $String(message.remain) : message.remain;
                else
                    object.remain = options.longs === $String ? $util.Long.prototype.toString.call(message.remain) : options.longs === $Number ? new $util.LongBits(message.remain.low >>> 0, message.remain.high >>> 0).toNumber(true) : message.remain;
            return object;
        };

        /**
         * Converts this QuotaResponse to JSON.
         * @function toJSON
         * @memberof model.QuotaResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        QuotaResponse.prototype.toJSON = function() {
            return QuotaResponse.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for QuotaResponse
         * @function getTypeUrl
         * @memberof model.QuotaResponse
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        QuotaResponse.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.QuotaResponse";
        };

        return QuotaResponse;
    })();

    model.Punishment = (function() {

        /**
         * Properties of a Punishment.
         * @typedef {Object} model.Punishment.$Properties
         * @property {model.Model.$Properties|null} [model] Punishment model
         * @property {model.Timestamp.$Properties|null} [endAt] Punishment endAt
         * @property {model.UInt64Value.$Properties|null} [userId] Punishment userId
         * @property {model.UInt64Value.$Properties|null} [identityId] Punishment identityId
         * @property {number|null} [type] Punishment type
         * @property {string|null} [reason] Punishment reason
         * @property {model.UInt64Value.$Properties|null} [categoryId] Punishment categoryId
         * @property {model.UInt64Value.$Properties|null} [fromThreadId] Punishment fromThreadId
         * @property {model.UInt64Value.$Properties|null} [fromPostId] Punishment fromPostId
         * @property {model.Thread.$Properties|null} [fromThread] Punishment fromThread
         * @property {model.Post.$Properties|null} [fromPost] Punishment fromPost
         * @property {boolean|null} [banUser] Punishment banUser
         * @property {number|Long|null} [days] Punishment days
         * @property {model.Category.$Properties|null} [category] Punishment category
         * @property {model.User.$Properties|null} [user] Punishment user
         * @property {model.Identity.$Properties|null} [identity] Punishment identity
         * @property {number|Long|null} [announcementThreadId] Punishment announcementThreadId
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a Punishment.
         * @memberof model
         * @interface IPunishment
         * @augments model.Punishment.$Properties
         * @deprecated Use model.Punishment.$Properties instead.
         */

        /**
         * Shape of a Punishment.
         * @typedef {model.Punishment.$Properties} model.Punishment.$Shape
         */

        /**
         * Constructs a new Punishment.
         * @memberof model
         * @classdesc Represents a Punishment.
         * @constructor
         * @param {model.Punishment.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Punishment = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Punishment model.
         * @member {model.Model.$Properties|null|undefined} model
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.model = null;

        /**
         * Punishment endAt.
         * @member {model.Timestamp.$Properties|null|undefined} endAt
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.endAt = null;

        /**
         * Punishment userId.
         * @member {model.UInt64Value.$Properties|null|undefined} userId
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.userId = null;

        /**
         * Punishment identityId.
         * @member {model.UInt64Value.$Properties|null|undefined} identityId
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.identityId = null;

        /**
         * Punishment type.
         * @member {number} type
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.type = 0;

        /**
         * Punishment reason.
         * @member {string} reason
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.reason = "";

        /**
         * Punishment categoryId.
         * @member {model.UInt64Value.$Properties|null|undefined} categoryId
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.categoryId = null;

        /**
         * Punishment fromThreadId.
         * @member {model.UInt64Value.$Properties|null|undefined} fromThreadId
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.fromThreadId = null;

        /**
         * Punishment fromPostId.
         * @member {model.UInt64Value.$Properties|null|undefined} fromPostId
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.fromPostId = null;

        /**
         * Punishment fromThread.
         * @member {model.Thread.$Properties|null|undefined} fromThread
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.fromThread = null;

        /**
         * Punishment fromPost.
         * @member {model.Post.$Properties|null|undefined} fromPost
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.fromPost = null;

        /**
         * Punishment banUser.
         * @member {boolean} banUser
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.banUser = false;

        /**
         * Punishment days.
         * @member {number|Long} days
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.days = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Punishment category.
         * @member {model.Category.$Properties|null|undefined} category
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.category = null;

        /**
         * Punishment user.
         * @member {model.User.$Properties|null|undefined} user
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.user = null;

        /**
         * Punishment identity.
         * @member {model.Identity.$Properties|null|undefined} identity
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.identity = null;

        /**
         * Punishment announcementThreadId.
         * @member {number|Long} announcementThreadId
         * @memberof model.Punishment
         * @instance
         */
        Punishment.prototype.announcementThreadId = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Creates a new Punishment instance using the specified properties.
         * @function create
         * @memberof model.Punishment
         * @static
         * @param {model.Punishment.$Properties=} [properties] Properties to set
         * @returns {model.Punishment} Punishment instance
         * @type {{
         *   (properties: model.Punishment.$Shape): model.Punishment & model.Punishment.$Shape;
         *   (properties?: model.Punishment.$Properties): model.Punishment;
         * }}
         */
        Punishment.create = function(properties) {
            return new Punishment(properties);
        };

        /**
         * Encodes the specified Punishment message. Does not implicitly {@link model.Punishment.verify|verify} messages.
         * @function encode
         * @memberof model.Punishment
         * @static
         * @param {model.Punishment.$Properties} message Punishment message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Punishment.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                $root.model.Model.encode(message.model, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.endAt != null && $Object.hasOwnProperty.call(message, "endAt"))
                $root.model.Timestamp.encode(message.endAt, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                $root.model.UInt64Value.encode(message.userId, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
            if (message.identityId != null && $Object.hasOwnProperty.call(message, "identityId"))
                $root.model.UInt64Value.encode(message.identityId, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
            if (message.type != null && $Object.hasOwnProperty.call(message, "type") && message.type !== 0)
                writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.type);
            if (message.reason != null && $Object.hasOwnProperty.call(message, "reason") && message.reason !== "")
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.reason);
            if (message.categoryId != null && $Object.hasOwnProperty.call(message, "categoryId"))
                $root.model.UInt64Value.encode(message.categoryId, writer.uint32(/* id 7, wireType 2 =*/58).fork(), _depth + 1).ldelim();
            if (message.fromThreadId != null && $Object.hasOwnProperty.call(message, "fromThreadId"))
                $root.model.UInt64Value.encode(message.fromThreadId, writer.uint32(/* id 8, wireType 2 =*/66).fork(), _depth + 1).ldelim();
            if (message.fromPostId != null && $Object.hasOwnProperty.call(message, "fromPostId"))
                $root.model.UInt64Value.encode(message.fromPostId, writer.uint32(/* id 9, wireType 2 =*/74).fork(), _depth + 1).ldelim();
            if (message.fromThread != null && $Object.hasOwnProperty.call(message, "fromThread"))
                $root.model.Thread.encode(message.fromThread, writer.uint32(/* id 10, wireType 2 =*/82).fork(), _depth + 1).ldelim();
            if (message.fromPost != null && $Object.hasOwnProperty.call(message, "fromPost"))
                $root.model.Post.encode(message.fromPost, writer.uint32(/* id 11, wireType 2 =*/90).fork(), _depth + 1).ldelim();
            if (message.banUser != null && $Object.hasOwnProperty.call(message, "banUser") && message.banUser !== false)
                writer.uint32(/* id 12, wireType 0 =*/96).bool(message.banUser);
            if (message.days != null && $Object.hasOwnProperty.call(message, "days") && (typeof message.days === "object" ? message.days.low || message.days.high : message.days !== 0))
                writer.uint32(/* id 13, wireType 0 =*/104).uint64(message.days);
            if (message.category != null && $Object.hasOwnProperty.call(message, "category"))
                $root.model.Category.encode(message.category, writer.uint32(/* id 14, wireType 2 =*/114).fork(), _depth + 1).ldelim();
            if (message.user != null && $Object.hasOwnProperty.call(message, "user"))
                $root.model.User.encode(message.user, writer.uint32(/* id 15, wireType 2 =*/122).fork(), _depth + 1).ldelim();
            if (message.identity != null && $Object.hasOwnProperty.call(message, "identity"))
                $root.model.Identity.encode(message.identity, writer.uint32(/* id 16, wireType 2 =*/130).fork(), _depth + 1).ldelim();
            if (message.announcementThreadId != null && $Object.hasOwnProperty.call(message, "announcementThreadId") && (typeof message.announcementThreadId === "object" ? message.announcementThreadId.low || message.announcementThreadId.high : message.announcementThreadId !== 0))
                writer.uint32(/* id 17, wireType 0 =*/136).uint64(message.announcementThreadId);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Punishment message, length delimited. Does not implicitly {@link model.Punishment.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.Punishment
         * @static
         * @param {model.Punishment.$Properties} message Punishment message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Punishment.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a Punishment message from the specified reader or buffer.
         * @function decode
         * @memberof model.Punishment
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.Punishment & model.Punishment.$Shape} Punishment
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Punishment.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.Punishment();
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
                        message.model = $root.model.Model.decode(reader, reader.uint32(), $undefined, _depth + 1, message.model);
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        message.endAt = $root.model.Timestamp.decode(reader, reader.uint32(), $undefined, _depth + 1, message.endAt);
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        message.userId = $root.model.UInt64Value.decode(reader, reader.uint32(), $undefined, _depth + 1, message.userId);
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        message.identityId = $root.model.UInt64Value.decode(reader, reader.uint32(), $undefined, _depth + 1, message.identityId);
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.type = value;
                        else
                            delete message.type;
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.reason = value;
                        else
                            delete message.reason;
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        message.categoryId = $root.model.UInt64Value.decode(reader, reader.uint32(), $undefined, _depth + 1, message.categoryId);
                        continue;
                    }
                case 8: {
                        if (wireType !== 2)
                            break;
                        message.fromThreadId = $root.model.UInt64Value.decode(reader, reader.uint32(), $undefined, _depth + 1, message.fromThreadId);
                        continue;
                    }
                case 9: {
                        if (wireType !== 2)
                            break;
                        message.fromPostId = $root.model.UInt64Value.decode(reader, reader.uint32(), $undefined, _depth + 1, message.fromPostId);
                        continue;
                    }
                case 10: {
                        if (wireType !== 2)
                            break;
                        message.fromThread = $root.model.Thread.decode(reader, reader.uint32(), $undefined, _depth + 1, message.fromThread);
                        continue;
                    }
                case 11: {
                        if (wireType !== 2)
                            break;
                        message.fromPost = $root.model.Post.decode(reader, reader.uint32(), $undefined, _depth + 1, message.fromPost);
                        continue;
                    }
                case 12: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.banUser = value;
                        else
                            delete message.banUser;
                        continue;
                    }
                case 13: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.days = value;
                        else
                            delete message.days;
                        continue;
                    }
                case 14: {
                        if (wireType !== 2)
                            break;
                        message.category = $root.model.Category.decode(reader, reader.uint32(), $undefined, _depth + 1, message.category);
                        continue;
                    }
                case 15: {
                        if (wireType !== 2)
                            break;
                        message.user = $root.model.User.decode(reader, reader.uint32(), $undefined, _depth + 1, message.user);
                        continue;
                    }
                case 16: {
                        if (wireType !== 2)
                            break;
                        message.identity = $root.model.Identity.decode(reader, reader.uint32(), $undefined, _depth + 1, message.identity);
                        continue;
                    }
                case 17: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.announcementThreadId = value;
                        else
                            delete message.announcementThreadId;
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
         * Decodes a Punishment message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.Punishment
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.Punishment & model.Punishment.$Shape} Punishment
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Punishment.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Punishment message.
         * @function verify
         * @memberof model.Punishment
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Punishment.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.model != null && $Object.hasOwnProperty.call(message, "model")) {
                let error = $root.model.Model.verify(message.model, _depth + 1);
                if (error)
                    return "model." + error;
            }
            if (message.endAt != null && $Object.hasOwnProperty.call(message, "endAt")) {
                let error = $root.model.Timestamp.verify(message.endAt, _depth + 1);
                if (error)
                    return "endAt." + error;
            }
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId")) {
                let error = $root.model.UInt64Value.verify(message.userId, _depth + 1);
                if (error)
                    return "userId." + error;
            }
            if (message.identityId != null && $Object.hasOwnProperty.call(message, "identityId")) {
                let error = $root.model.UInt64Value.verify(message.identityId, _depth + 1);
                if (error)
                    return "identityId." + error;
            }
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                if (!$util.isInteger(message.type))
                    return "type: integer expected";
            if (message.reason != null && $Object.hasOwnProperty.call(message, "reason"))
                if (!$util.isString(message.reason))
                    return "reason: string expected";
            if (message.categoryId != null && $Object.hasOwnProperty.call(message, "categoryId")) {
                let error = $root.model.UInt64Value.verify(message.categoryId, _depth + 1);
                if (error)
                    return "categoryId." + error;
            }
            if (message.fromThreadId != null && $Object.hasOwnProperty.call(message, "fromThreadId")) {
                let error = $root.model.UInt64Value.verify(message.fromThreadId, _depth + 1);
                if (error)
                    return "fromThreadId." + error;
            }
            if (message.fromPostId != null && $Object.hasOwnProperty.call(message, "fromPostId")) {
                let error = $root.model.UInt64Value.verify(message.fromPostId, _depth + 1);
                if (error)
                    return "fromPostId." + error;
            }
            if (message.fromThread != null && $Object.hasOwnProperty.call(message, "fromThread")) {
                let error = $root.model.Thread.verify(message.fromThread, _depth + 1);
                if (error)
                    return "fromThread." + error;
            }
            if (message.fromPost != null && $Object.hasOwnProperty.call(message, "fromPost")) {
                let error = $root.model.Post.verify(message.fromPost, _depth + 1);
                if (error)
                    return "fromPost." + error;
            }
            if (message.banUser != null && $Object.hasOwnProperty.call(message, "banUser"))
                if (typeof message.banUser !== "boolean")
                    return "banUser: boolean expected";
            if (message.days != null && $Object.hasOwnProperty.call(message, "days"))
                if (!$util.isInteger(message.days) && !(message.days && $util.isInteger(message.days.low) && $util.isInteger(message.days.high)))
                    return "days: integer|Long expected";
            if (message.category != null && $Object.hasOwnProperty.call(message, "category")) {
                let error = $root.model.Category.verify(message.category, _depth + 1);
                if (error)
                    return "category." + error;
            }
            if (message.user != null && $Object.hasOwnProperty.call(message, "user")) {
                let error = $root.model.User.verify(message.user, _depth + 1);
                if (error)
                    return "user." + error;
            }
            if (message.identity != null && $Object.hasOwnProperty.call(message, "identity")) {
                let error = $root.model.Identity.verify(message.identity, _depth + 1);
                if (error)
                    return "identity." + error;
            }
            if (message.announcementThreadId != null && $Object.hasOwnProperty.call(message, "announcementThreadId"))
                if (!$util.isInteger(message.announcementThreadId) && !(message.announcementThreadId && $util.isInteger(message.announcementThreadId.low) && $util.isInteger(message.announcementThreadId.high)))
                    return "announcementThreadId: integer|Long expected";
            return null;
        };

        /**
         * Creates a Punishment message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.Punishment
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.Punishment} Punishment
         */
        Punishment.fromObject = function (object, _depth) {
            if (object instanceof $root.model.Punishment)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.Punishment: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.Punishment();
            if (object.model != null) {
                if (!$util.isObject(object.model))
                    throw $TypeError(".model.Punishment.model: object expected");
                message.model = $root.model.Model.fromObject(object.model, _depth + 1);
            }
            if (object.endAt != null) {
                if (!$util.isObject(object.endAt))
                    throw $TypeError(".model.Punishment.endAt: object expected");
                message.endAt = $root.model.Timestamp.fromObject(object.endAt, _depth + 1);
            }
            if (object.userId != null) {
                if (!$util.isObject(object.userId))
                    throw $TypeError(".model.Punishment.userId: object expected");
                message.userId = $root.model.UInt64Value.fromObject(object.userId, _depth + 1);
            }
            if (object.identityId != null) {
                if (!$util.isObject(object.identityId))
                    throw $TypeError(".model.Punishment.identityId: object expected");
                message.identityId = $root.model.UInt64Value.fromObject(object.identityId, _depth + 1);
            }
            if (object.type != null)
                if ($Number(object.type) !== 0)
                    message.type = object.type >>> 0;
            if (object.reason != null)
                if (typeof object.reason !== "string" || object.reason.length)
                    message.reason = $String(object.reason);
            if (object.categoryId != null) {
                if (!$util.isObject(object.categoryId))
                    throw $TypeError(".model.Punishment.categoryId: object expected");
                message.categoryId = $root.model.UInt64Value.fromObject(object.categoryId, _depth + 1);
            }
            if (object.fromThreadId != null) {
                if (!$util.isObject(object.fromThreadId))
                    throw $TypeError(".model.Punishment.fromThreadId: object expected");
                message.fromThreadId = $root.model.UInt64Value.fromObject(object.fromThreadId, _depth + 1);
            }
            if (object.fromPostId != null) {
                if (!$util.isObject(object.fromPostId))
                    throw $TypeError(".model.Punishment.fromPostId: object expected");
                message.fromPostId = $root.model.UInt64Value.fromObject(object.fromPostId, _depth + 1);
            }
            if (object.fromThread != null) {
                if (!$util.isObject(object.fromThread))
                    throw $TypeError(".model.Punishment.fromThread: object expected");
                message.fromThread = $root.model.Thread.fromObject(object.fromThread, _depth + 1);
            }
            if (object.fromPost != null) {
                if (!$util.isObject(object.fromPost))
                    throw $TypeError(".model.Punishment.fromPost: object expected");
                message.fromPost = $root.model.Post.fromObject(object.fromPost, _depth + 1);
            }
            if (object.banUser != null)
                if (object.banUser)
                    message.banUser = $Boolean(object.banUser);
            if (object.days != null)
                if (typeof object.days === "object" ? object.days.low || object.days.high : $Number(object.days) !== 0)
                    if ($util.Long)
                        message.days = $util.Long.fromValue(object.days, true);
                    else if (typeof object.days === "string")
                        message.days = $parseInt(object.days, 10);
                    else if (typeof object.days === "number")
                        message.days = object.days;
                    else if (typeof object.days === "object")
                        message.days = new $util.LongBits(object.days.low >>> 0, object.days.high >>> 0).toNumber(true);
            if (object.category != null) {
                if (!$util.isObject(object.category))
                    throw $TypeError(".model.Punishment.category: object expected");
                message.category = $root.model.Category.fromObject(object.category, _depth + 1);
            }
            if (object.user != null) {
                if (!$util.isObject(object.user))
                    throw $TypeError(".model.Punishment.user: object expected");
                message.user = $root.model.User.fromObject(object.user, _depth + 1);
            }
            if (object.identity != null) {
                if (!$util.isObject(object.identity))
                    throw $TypeError(".model.Punishment.identity: object expected");
                message.identity = $root.model.Identity.fromObject(object.identity, _depth + 1);
            }
            if (object.announcementThreadId != null)
                if (typeof object.announcementThreadId === "object" ? object.announcementThreadId.low || object.announcementThreadId.high : $Number(object.announcementThreadId) !== 0)
                    if ($util.Long)
                        message.announcementThreadId = $util.Long.fromValue(object.announcementThreadId, true);
                    else if (typeof object.announcementThreadId === "string")
                        message.announcementThreadId = $parseInt(object.announcementThreadId, 10);
                    else if (typeof object.announcementThreadId === "number")
                        message.announcementThreadId = object.announcementThreadId;
                    else if (typeof object.announcementThreadId === "object")
                        message.announcementThreadId = new $util.LongBits(object.announcementThreadId.low >>> 0, object.announcementThreadId.high >>> 0).toNumber(true);
            return message;
        };

        /**
         * Creates a plain object from a Punishment message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.Punishment
         * @static
         * @param {model.Punishment} message Punishment
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Punishment.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.model = null;
                object.endAt = null;
                object.userId = null;
                object.identityId = null;
                object.type = 0;
                object.reason = "";
                object.categoryId = null;
                object.fromThreadId = null;
                object.fromPostId = null;
                object.fromThread = null;
                object.fromPost = null;
                object.banUser = false;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.days = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.days = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.category = null;
                object.user = null;
                object.identity = null;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.announcementThreadId = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.announcementThreadId = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.model != null && $Object.hasOwnProperty.call(message, "model"))
                object.model = $root.model.Model.toObject(message.model, options, _depth + 1);
            if (message.endAt != null && $Object.hasOwnProperty.call(message, "endAt"))
                object.endAt = $root.model.Timestamp.toObject(message.endAt, options, _depth + 1);
            if (message.userId != null && $Object.hasOwnProperty.call(message, "userId"))
                object.userId = $root.model.UInt64Value.toObject(message.userId, options, _depth + 1);
            if (message.identityId != null && $Object.hasOwnProperty.call(message, "identityId"))
                object.identityId = $root.model.UInt64Value.toObject(message.identityId, options, _depth + 1);
            if (message.type != null && $Object.hasOwnProperty.call(message, "type"))
                object.type = message.type;
            if (message.reason != null && $Object.hasOwnProperty.call(message, "reason"))
                object.reason = message.reason;
            if (message.categoryId != null && $Object.hasOwnProperty.call(message, "categoryId"))
                object.categoryId = $root.model.UInt64Value.toObject(message.categoryId, options, _depth + 1);
            if (message.fromThreadId != null && $Object.hasOwnProperty.call(message, "fromThreadId"))
                object.fromThreadId = $root.model.UInt64Value.toObject(message.fromThreadId, options, _depth + 1);
            if (message.fromPostId != null && $Object.hasOwnProperty.call(message, "fromPostId"))
                object.fromPostId = $root.model.UInt64Value.toObject(message.fromPostId, options, _depth + 1);
            if (message.fromThread != null && $Object.hasOwnProperty.call(message, "fromThread"))
                object.fromThread = $root.model.Thread.toObject(message.fromThread, options, _depth + 1);
            if (message.fromPost != null && $Object.hasOwnProperty.call(message, "fromPost"))
                object.fromPost = $root.model.Post.toObject(message.fromPost, options, _depth + 1);
            if (message.banUser != null && $Object.hasOwnProperty.call(message, "banUser"))
                object.banUser = message.banUser;
            if (message.days != null && $Object.hasOwnProperty.call(message, "days"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.days = typeof message.days === "number" ? $BigInt(message.days) : $util.Long.fromBits(message.days.low >>> 0, message.days.high >>> 0, true).toBigInt();
                else if (typeof message.days === "number")
                    object.days = options.longs === $String ? $String(message.days) : message.days;
                else
                    object.days = options.longs === $String ? $util.Long.prototype.toString.call(message.days) : options.longs === $Number ? new $util.LongBits(message.days.low >>> 0, message.days.high >>> 0).toNumber(true) : message.days;
            if (message.category != null && $Object.hasOwnProperty.call(message, "category"))
                object.category = $root.model.Category.toObject(message.category, options, _depth + 1);
            if (message.user != null && $Object.hasOwnProperty.call(message, "user"))
                object.user = $root.model.User.toObject(message.user, options, _depth + 1);
            if (message.identity != null && $Object.hasOwnProperty.call(message, "identity"))
                object.identity = $root.model.Identity.toObject(message.identity, options, _depth + 1);
            if (message.announcementThreadId != null && $Object.hasOwnProperty.call(message, "announcementThreadId"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.announcementThreadId = typeof message.announcementThreadId === "number" ? $BigInt(message.announcementThreadId) : $util.Long.fromBits(message.announcementThreadId.low >>> 0, message.announcementThreadId.high >>> 0, true).toBigInt();
                else if (typeof message.announcementThreadId === "number")
                    object.announcementThreadId = options.longs === $String ? $String(message.announcementThreadId) : message.announcementThreadId;
                else
                    object.announcementThreadId = options.longs === $String ? $util.Long.prototype.toString.call(message.announcementThreadId) : options.longs === $Number ? new $util.LongBits(message.announcementThreadId.low >>> 0, message.announcementThreadId.high >>> 0).toNumber(true) : message.announcementThreadId;
            return object;
        };

        /**
         * Converts this Punishment to JSON.
         * @function toJSON
         * @memberof model.Punishment
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Punishment.prototype.toJSON = function() {
            return Punishment.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Punishment
         * @function getTypeUrl
         * @memberof model.Punishment
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Punishment.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.Punishment";
        };

        return Punishment;
    })();

    model.PunishmentsResponse = (function() {

        /**
         * Properties of a PunishmentsResponse.
         * @typedef {Object} model.PunishmentsResponse.$Properties
         * @property {Array.<model.Punishment.$Properties>|null} [punishments] PunishmentsResponse punishments
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PunishmentsResponse.
         * @memberof model
         * @interface IPunishmentsResponse
         * @augments model.PunishmentsResponse.$Properties
         * @deprecated Use model.PunishmentsResponse.$Properties instead.
         */

        /**
         * Shape of a PunishmentsResponse.
         * @typedef {model.PunishmentsResponse.$Properties} model.PunishmentsResponse.$Shape
         */

        /**
         * Constructs a new PunishmentsResponse.
         * @memberof model
         * @classdesc Represents a PunishmentsResponse.
         * @constructor
         * @param {model.PunishmentsResponse.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const PunishmentsResponse = function (properties) {
            this.punishments = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PunishmentsResponse punishments.
         * @member {Array.<model.Punishment.$Properties>} punishments
         * @memberof model.PunishmentsResponse
         * @instance
         */
        PunishmentsResponse.prototype.punishments = $util.emptyArray;

        /**
         * Creates a new PunishmentsResponse instance using the specified properties.
         * @function create
         * @memberof model.PunishmentsResponse
         * @static
         * @param {model.PunishmentsResponse.$Properties=} [properties] Properties to set
         * @returns {model.PunishmentsResponse} PunishmentsResponse instance
         * @type {{
         *   (properties: model.PunishmentsResponse.$Shape): model.PunishmentsResponse & model.PunishmentsResponse.$Shape;
         *   (properties?: model.PunishmentsResponse.$Properties): model.PunishmentsResponse;
         * }}
         */
        PunishmentsResponse.create = function(properties) {
            return new PunishmentsResponse(properties);
        };

        /**
         * Encodes the specified PunishmentsResponse message. Does not implicitly {@link model.PunishmentsResponse.verify|verify} messages.
         * @function encode
         * @memberof model.PunishmentsResponse
         * @static
         * @param {model.PunishmentsResponse.$Properties} message PunishmentsResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PunishmentsResponse.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.punishments != null && message.punishments.length)
                for (let i = 0; i < message.punishments.length; ++i)
                    $root.model.Punishment.encode(message.punishments[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PunishmentsResponse message, length delimited. Does not implicitly {@link model.PunishmentsResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof model.PunishmentsResponse
         * @static
         * @param {model.PunishmentsResponse.$Properties} message PunishmentsResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PunishmentsResponse.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PunishmentsResponse message from the specified reader or buffer.
         * @function decode
         * @memberof model.PunishmentsResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {model.PunishmentsResponse & model.PunishmentsResponse.$Shape} PunishmentsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PunishmentsResponse.decode = function (reader, length, _end, _depth, _target) {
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
            message = _target || new $root.model.PunishmentsResponse();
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
                        if (!(message.punishments && message.punishments.length))
                            message.punishments = [];
                        message.punishments.push($root.model.Punishment.decode(reader, reader.uint32(), $undefined, _depth + 1));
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
         * Decodes a PunishmentsResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof model.PunishmentsResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {model.PunishmentsResponse & model.PunishmentsResponse.$Shape} PunishmentsResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PunishmentsResponse.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PunishmentsResponse message.
         * @function verify
         * @memberof model.PunishmentsResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PunishmentsResponse.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.punishments != null && $Object.hasOwnProperty.call(message, "punishments")) {
                if (!$Array.isArray(message.punishments))
                    return "punishments: array expected";
                for (let i = 0; i < message.punishments.length; ++i) {
                    let error = $root.model.Punishment.verify(message.punishments[i], _depth + 1);
                    if (error)
                        return "punishments." + error;
                }
            }
            return null;
        };

        /**
         * Creates a PunishmentsResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof model.PunishmentsResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {model.PunishmentsResponse} PunishmentsResponse
         */
        PunishmentsResponse.fromObject = function (object, _depth) {
            if (object instanceof $root.model.PunishmentsResponse)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".model.PunishmentsResponse: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.model.PunishmentsResponse();
            if (object.punishments) {
                if (!$Array.isArray(object.punishments))
                    throw $TypeError(".model.PunishmentsResponse.punishments: array expected");
                message.punishments = $Array(object.punishments.length);
                for (let i = 0; i < object.punishments.length; ++i) {
                    if (!$util.isObject(object.punishments[i]))
                        throw $TypeError(".model.PunishmentsResponse.punishments: object expected");
                    message.punishments[i] = $root.model.Punishment.fromObject(object.punishments[i], _depth + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a PunishmentsResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof model.PunishmentsResponse
         * @static
         * @param {model.PunishmentsResponse} message PunishmentsResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PunishmentsResponse.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.punishments = [];
            if (message.punishments && message.punishments.length) {
                object.punishments = $Array(message.punishments.length);
                for (let j = 0; j < message.punishments.length; ++j)
                    object.punishments[j] = $root.model.Punishment.toObject(message.punishments[j], options, _depth + 1);
            }
            return object;
        };

        /**
         * Converts this PunishmentsResponse to JSON.
         * @function toJSON
         * @memberof model.PunishmentsResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PunishmentsResponse.prototype.toJSON = function() {
            return PunishmentsResponse.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PunishmentsResponse
         * @function getTypeUrl
         * @memberof model.PunishmentsResponse
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PunishmentsResponse.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/model.PunishmentsResponse";
        };

        return PunishmentsResponse;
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

        /**
         * Callback as used by {@link model.TreeHole#getSiteConfig}.
         * @memberof model.TreeHole
         * @typedef GetSiteConfigCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.SiteConfig} [response] SiteConfig
         */

        /**
         * Calls GetSiteConfig.
         * @memberof model.TreeHole
         * @typedef GetSiteConfig
         * @type {{
         *   (request: model.IEmptyRequest, callback: model.TreeHole.GetSiteConfigCallback): void;
         *   (request: model.IEmptyRequest): Promise<model.SiteConfig>;
         *   readonly name: "GetSiteConfig";
         *   readonly path: "/model.TreeHole/GetSiteConfig";
         *   readonly requestType: "EmptyRequest";
         *   readonly responseType: "SiteConfig";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetSiteConfig.
         * @name model.TreeHole#getSiteConfig
         * @type {model.TreeHole.GetSiteConfig}
         */
        $Object.defineProperties(TreeHole.prototype.getSiteConfig = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getSiteConfig, $root.model.EmptyRequest, $root.model.SiteConfig, request, callback);
        }, {
            name: { value: "GetSiteConfig" },
            path: { value: "/model.TreeHole/GetSiteConfig" },
            requestType: { value: "EmptyRequest" },
            responseType: { value: "SiteConfig" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getProfile}.
         * @memberof model.TreeHole
         * @typedef GetProfileCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.User} [response] User
         */

        /**
         * Calls GetProfile.
         * @memberof model.TreeHole
         * @typedef GetProfile
         * @type {{
         *   (request: model.IEmptyRequest, callback: model.TreeHole.GetProfileCallback): void;
         *   (request: model.IEmptyRequest): Promise<model.User>;
         *   readonly name: "GetProfile";
         *   readonly path: "/model.TreeHole/GetProfile";
         *   readonly requestType: "EmptyRequest";
         *   readonly responseType: "User";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetProfile.
         * @name model.TreeHole#getProfile
         * @type {model.TreeHole.GetProfile}
         */
        $Object.defineProperties(TreeHole.prototype.getProfile = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getProfile, $root.model.EmptyRequest, $root.model.User, request, callback);
        }, {
            name: { value: "GetProfile" },
            path: { value: "/model.TreeHole/GetProfile" },
            requestType: { value: "EmptyRequest" },
            responseType: { value: "User" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#setActiveIdentity}.
         * @memberof model.TreeHole
         * @typedef SetActiveIdentityCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.User} [response] User
         */

        /**
         * Calls SetActiveIdentity.
         * @memberof model.TreeHole
         * @typedef SetActiveIdentity
         * @type {{
         *   (request: model.IIDRequest, callback: model.TreeHole.SetActiveIdentityCallback): void;
         *   (request: model.IIDRequest): Promise<model.User>;
         *   readonly name: "SetActiveIdentity";
         *   readonly path: "/model.TreeHole/SetActiveIdentity";
         *   readonly requestType: "IDRequest";
         *   readonly responseType: "User";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls SetActiveIdentity.
         * @name model.TreeHole#setActiveIdentity
         * @type {model.TreeHole.SetActiveIdentity}
         */
        $Object.defineProperties(TreeHole.prototype.setActiveIdentity = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.setActiveIdentity, $root.model.IDRequest, $root.model.User, request, callback);
        }, {
            name: { value: "SetActiveIdentity" },
            path: { value: "/model.TreeHole/SetActiveIdentity" },
            requestType: { value: "IDRequest" },
            responseType: { value: "User" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getAllCategories}.
         * @memberof model.TreeHole
         * @typedef GetAllCategoriesCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.CategoriesResponse} [response] CategoriesResponse
         */

        /**
         * Calls GetAllCategories.
         * @memberof model.TreeHole
         * @typedef GetAllCategories
         * @type {{
         *   (request: model.IEmptyRequest, callback: model.TreeHole.GetAllCategoriesCallback): void;
         *   (request: model.IEmptyRequest): Promise<model.CategoriesResponse>;
         *   readonly name: "GetAllCategories";
         *   readonly path: "/model.TreeHole/GetAllCategories";
         *   readonly requestType: "EmptyRequest";
         *   readonly responseType: "CategoriesResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetAllCategories.
         * @name model.TreeHole#getAllCategories
         * @type {model.TreeHole.GetAllCategories}
         */
        $Object.defineProperties(TreeHole.prototype.getAllCategories = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getAllCategories, $root.model.EmptyRequest, $root.model.CategoriesResponse, request, callback);
        }, {
            name: { value: "GetAllCategories" },
            path: { value: "/model.TreeHole/GetAllCategories" },
            requestType: { value: "EmptyRequest" },
            responseType: { value: "CategoriesResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getAllTags}.
         * @memberof model.TreeHole
         * @typedef GetAllTagsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.TagsResponse} [response] TagsResponse
         */

        /**
         * Calls GetAllTags.
         * @memberof model.TreeHole
         * @typedef GetAllTags
         * @type {{
         *   (request: model.ITagsRequest, callback: model.TreeHole.GetAllTagsCallback): void;
         *   (request: model.ITagsRequest): Promise<model.TagsResponse>;
         *   readonly name: "GetAllTags";
         *   readonly path: "/model.TreeHole/GetAllTags";
         *   readonly requestType: "TagsRequest";
         *   readonly responseType: "TagsResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetAllTags.
         * @name model.TreeHole#getAllTags
         * @type {model.TreeHole.GetAllTags}
         */
        $Object.defineProperties(TreeHole.prototype.getAllTags = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getAllTags, $root.model.TagsRequest, $root.model.TagsResponse, request, callback);
        }, {
            name: { value: "GetAllTags" },
            path: { value: "/model.TreeHole/GetAllTags" },
            requestType: { value: "TagsRequest" },
            responseType: { value: "TagsResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getBrowsableTags}.
         * @memberof model.TreeHole
         * @typedef GetBrowsableTagsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.TagsResponse} [response] TagsResponse
         */

        /**
         * Calls GetBrowsableTags.
         * @memberof model.TreeHole
         * @typedef GetBrowsableTags
         * @type {{
         *   (request: model.IEmptyRequest, callback: model.TreeHole.GetBrowsableTagsCallback): void;
         *   (request: model.IEmptyRequest): Promise<model.TagsResponse>;
         *   readonly name: "GetBrowsableTags";
         *   readonly path: "/model.TreeHole/GetBrowsableTags";
         *   readonly requestType: "EmptyRequest";
         *   readonly responseType: "TagsResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetBrowsableTags.
         * @name model.TreeHole#getBrowsableTags
         * @type {model.TreeHole.GetBrowsableTags}
         */
        $Object.defineProperties(TreeHole.prototype.getBrowsableTags = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getBrowsableTags, $root.model.EmptyRequest, $root.model.TagsResponse, request, callback);
        }, {
            name: { value: "GetBrowsableTags" },
            path: { value: "/model.TreeHole/GetBrowsableTags" },
            requestType: { value: "EmptyRequest" },
            responseType: { value: "TagsResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getHottestThreads}.
         * @memberof model.TreeHole
         * @typedef GetHottestThreadsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.ThreadsResponse} [response] ThreadsResponse
         */

        /**
         * Calls GetHottestThreads.
         * @memberof model.TreeHole
         * @typedef GetHottestThreads
         * @type {{
         *   (request: model.IThreadsQueryRequest, callback: model.TreeHole.GetHottestThreadsCallback): void;
         *   (request: model.IThreadsQueryRequest): Promise<model.ThreadsResponse>;
         *   readonly name: "GetHottestThreads";
         *   readonly path: "/model.TreeHole/GetHottestThreads";
         *   readonly requestType: "ThreadsQueryRequest";
         *   readonly responseType: "ThreadsResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetHottestThreads.
         * @name model.TreeHole#getHottestThreads
         * @type {model.TreeHole.GetHottestThreads}
         */
        $Object.defineProperties(TreeHole.prototype.getHottestThreads = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getHottestThreads, $root.model.ThreadsQueryRequest, $root.model.ThreadsResponse, request, callback);
        }, {
            name: { value: "GetHottestThreads" },
            path: { value: "/model.TreeHole/GetHottestThreads" },
            requestType: { value: "ThreadsQueryRequest" },
            responseType: { value: "ThreadsResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getLatestThreads}.
         * @memberof model.TreeHole
         * @typedef GetLatestThreadsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.ThreadsResponse} [response] ThreadsResponse
         */

        /**
         * Calls GetLatestThreads.
         * @memberof model.TreeHole
         * @typedef GetLatestThreads
         * @type {{
         *   (request: model.IThreadsQueryRequest, callback: model.TreeHole.GetLatestThreadsCallback): void;
         *   (request: model.IThreadsQueryRequest): Promise<model.ThreadsResponse>;
         *   readonly name: "GetLatestThreads";
         *   readonly path: "/model.TreeHole/GetLatestThreads";
         *   readonly requestType: "ThreadsQueryRequest";
         *   readonly responseType: "ThreadsResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetLatestThreads.
         * @name model.TreeHole#getLatestThreads
         * @type {model.TreeHole.GetLatestThreads}
         */
        $Object.defineProperties(TreeHole.prototype.getLatestThreads = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getLatestThreads, $root.model.ThreadsQueryRequest, $root.model.ThreadsResponse, request, callback);
        }, {
            name: { value: "GetLatestThreads" },
            path: { value: "/model.TreeHole/GetLatestThreads" },
            requestType: { value: "ThreadsQueryRequest" },
            responseType: { value: "ThreadsResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getUserThreads}.
         * @memberof model.TreeHole
         * @typedef GetUserThreadsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.ThreadsResponse} [response] ThreadsResponse
         */

        /**
         * Calls GetUserThreads.
         * @memberof model.TreeHole
         * @typedef GetUserThreads
         * @type {{
         *   (request: model.IThreadsQueryRequest, callback: model.TreeHole.GetUserThreadsCallback): void;
         *   (request: model.IThreadsQueryRequest): Promise<model.ThreadsResponse>;
         *   readonly name: "GetUserThreads";
         *   readonly path: "/model.TreeHole/GetUserThreads";
         *   readonly requestType: "ThreadsQueryRequest";
         *   readonly responseType: "ThreadsResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetUserThreads.
         * @name model.TreeHole#getUserThreads
         * @type {model.TreeHole.GetUserThreads}
         */
        $Object.defineProperties(TreeHole.prototype.getUserThreads = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getUserThreads, $root.model.ThreadsQueryRequest, $root.model.ThreadsResponse, request, callback);
        }, {
            name: { value: "GetUserThreads" },
            path: { value: "/model.TreeHole/GetUserThreads" },
            requestType: { value: "ThreadsQueryRequest" },
            responseType: { value: "ThreadsResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getUserPosts}.
         * @memberof model.TreeHole
         * @typedef GetUserPostsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.PostsResponse} [response] PostsResponse
         */

        /**
         * Calls GetUserPosts.
         * @memberof model.TreeHole
         * @typedef GetUserPosts
         * @type {{
         *   (request: model.IPostsQueryRequest, callback: model.TreeHole.GetUserPostsCallback): void;
         *   (request: model.IPostsQueryRequest): Promise<model.PostsResponse>;
         *   readonly name: "GetUserPosts";
         *   readonly path: "/model.TreeHole/GetUserPosts";
         *   readonly requestType: "PostsQueryRequest";
         *   readonly responseType: "PostsResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetUserPosts.
         * @name model.TreeHole#getUserPosts
         * @type {model.TreeHole.GetUserPosts}
         */
        $Object.defineProperties(TreeHole.prototype.getUserPosts = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getUserPosts, $root.model.PostsQueryRequest, $root.model.PostsResponse, request, callback);
        }, {
            name: { value: "GetUserPosts" },
            path: { value: "/model.TreeHole/GetUserPosts" },
            requestType: { value: "PostsQueryRequest" },
            responseType: { value: "PostsResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getUserFavThreads}.
         * @memberof model.TreeHole
         * @typedef GetUserFavThreadsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.ThreadsResponse} [response] ThreadsResponse
         */

        /**
         * Calls GetUserFavThreads.
         * @memberof model.TreeHole
         * @typedef GetUserFavThreads
         * @type {{
         *   (request: model.IThreadsQueryRequest, callback: model.TreeHole.GetUserFavThreadsCallback): void;
         *   (request: model.IThreadsQueryRequest): Promise<model.ThreadsResponse>;
         *   readonly name: "GetUserFavThreads";
         *   readonly path: "/model.TreeHole/GetUserFavThreads";
         *   readonly requestType: "ThreadsQueryRequest";
         *   readonly responseType: "ThreadsResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetUserFavThreads.
         * @name model.TreeHole#getUserFavThreads
         * @type {model.TreeHole.GetUserFavThreads}
         */
        $Object.defineProperties(TreeHole.prototype.getUserFavThreads = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getUserFavThreads, $root.model.ThreadsQueryRequest, $root.model.ThreadsResponse, request, callback);
        }, {
            name: { value: "GetUserFavThreads" },
            path: { value: "/model.TreeHole/GetUserFavThreads" },
            requestType: { value: "ThreadsQueryRequest" },
            responseType: { value: "ThreadsResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#searchThreads}.
         * @memberof model.TreeHole
         * @typedef SearchThreadsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.ThreadsResponse} [response] ThreadsResponse
         */

        /**
         * Calls SearchThreads.
         * @memberof model.TreeHole
         * @typedef SearchThreads
         * @type {{
         *   (request: model.ISearchRequest, callback: model.TreeHole.SearchThreadsCallback): void;
         *   (request: model.ISearchRequest): Promise<model.ThreadsResponse>;
         *   readonly name: "SearchThreads";
         *   readonly path: "/model.TreeHole/SearchThreads";
         *   readonly requestType: "SearchRequest";
         *   readonly responseType: "ThreadsResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls SearchThreads.
         * @name model.TreeHole#searchThreads
         * @type {model.TreeHole.SearchThreads}
         */
        $Object.defineProperties(TreeHole.prototype.searchThreads = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.searchThreads, $root.model.SearchRequest, $root.model.ThreadsResponse, request, callback);
        }, {
            name: { value: "SearchThreads" },
            path: { value: "/model.TreeHole/SearchThreads" },
            requestType: { value: "SearchRequest" },
            responseType: { value: "ThreadsResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getThreadUserIdentities}.
         * @memberof model.TreeHole
         * @typedef GetThreadUserIdentitiesCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.IdentitiesResponse} [response] IdentitiesResponse
         */

        /**
         * Calls GetThreadUserIdentities.
         * @memberof model.TreeHole
         * @typedef GetThreadUserIdentities
         * @type {{
         *   (request: model.IThread, callback: model.TreeHole.GetThreadUserIdentitiesCallback): void;
         *   (request: model.IThread): Promise<model.IdentitiesResponse>;
         *   readonly name: "GetThreadUserIdentities";
         *   readonly path: "/model.TreeHole/GetThreadUserIdentities";
         *   readonly requestType: "Thread";
         *   readonly responseType: "IdentitiesResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetThreadUserIdentities.
         * @name model.TreeHole#getThreadUserIdentities
         * @type {model.TreeHole.GetThreadUserIdentities}
         */
        $Object.defineProperties(TreeHole.prototype.getThreadUserIdentities = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getThreadUserIdentities, $root.model.Thread, $root.model.IdentitiesResponse, request, callback);
        }, {
            name: { value: "GetThreadUserIdentities" },
            path: { value: "/model.TreeHole/GetThreadUserIdentities" },
            requestType: { value: "Thread" },
            responseType: { value: "IdentitiesResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#putThread}.
         * @memberof model.TreeHole
         * @typedef PutThreadCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.Thread} [response] Thread
         */

        /**
         * Calls PutThread.
         * @memberof model.TreeHole
         * @typedef PutThread
         * @type {{
         *   (request: model.IThread, callback: model.TreeHole.PutThreadCallback): void;
         *   (request: model.IThread): Promise<model.Thread>;
         *   readonly name: "PutThread";
         *   readonly path: "/model.TreeHole/PutThread";
         *   readonly requestType: "Thread";
         *   readonly responseType: "Thread";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls PutThread.
         * @name model.TreeHole#putThread
         * @type {model.TreeHole.PutThread}
         */
        $Object.defineProperties(TreeHole.prototype.putThread = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.putThread, $root.model.Thread, $root.model.Thread, request, callback);
        }, {
            name: { value: "PutThread" },
            path: { value: "/model.TreeHole/PutThread" },
            requestType: { value: "Thread" },
            responseType: { value: "Thread" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#putPost}.
         * @memberof model.TreeHole
         * @typedef PutPostCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.Post} [response] Post
         */

        /**
         * Calls PutPost.
         * @memberof model.TreeHole
         * @typedef PutPost
         * @type {{
         *   (request: model.IPost, callback: model.TreeHole.PutPostCallback): void;
         *   (request: model.IPost): Promise<model.Post>;
         *   readonly name: "PutPost";
         *   readonly path: "/model.TreeHole/PutPost";
         *   readonly requestType: "Post";
         *   readonly responseType: "Post";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls PutPost.
         * @name model.TreeHole#putPost
         * @type {model.TreeHole.PutPost}
         */
        $Object.defineProperties(TreeHole.prototype.putPost = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.putPost, $root.model.Post, $root.model.Post, request, callback);
        }, {
            name: { value: "PutPost" },
            path: { value: "/model.TreeHole/PutPost" },
            requestType: { value: "Post" },
            responseType: { value: "Post" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getPost}.
         * @memberof model.TreeHole
         * @typedef GetPostCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.Post} [response] Post
         */

        /**
         * Calls GetPost.
         * @memberof model.TreeHole
         * @typedef GetPost
         * @type {{
         *   (request: model.IPost, callback: model.TreeHole.GetPostCallback): void;
         *   (request: model.IPost): Promise<model.Post>;
         *   readonly name: "GetPost";
         *   readonly path: "/model.TreeHole/GetPost";
         *   readonly requestType: "Post";
         *   readonly responseType: "Post";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetPost.
         * @name model.TreeHole#getPost
         * @type {model.TreeHole.GetPost}
         */
        $Object.defineProperties(TreeHole.prototype.getPost = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getPost, $root.model.Post, $root.model.Post, request, callback);
        }, {
            name: { value: "GetPost" },
            path: { value: "/model.TreeHole/GetPost" },
            requestType: { value: "Post" },
            responseType: { value: "Post" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getThread}.
         * @memberof model.TreeHole
         * @typedef GetThreadCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.Thread} [response] Thread
         */

        /**
         * Calls GetThread.
         * @memberof model.TreeHole
         * @typedef GetThread
         * @type {{
         *   (request: model.IPostsQueryRequest, callback: model.TreeHole.GetThreadCallback): void;
         *   (request: model.IPostsQueryRequest): Promise<model.Thread>;
         *   readonly name: "GetThread";
         *   readonly path: "/model.TreeHole/GetThread";
         *   readonly requestType: "PostsQueryRequest";
         *   readonly responseType: "Thread";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetThread.
         * @name model.TreeHole#getThread
         * @type {model.TreeHole.GetThread}
         */
        $Object.defineProperties(TreeHole.prototype.getThread = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getThread, $root.model.PostsQueryRequest, $root.model.Thread, request, callback);
        }, {
            name: { value: "GetThread" },
            path: { value: "/model.TreeHole/GetThread" },
            requestType: { value: "PostsQueryRequest" },
            responseType: { value: "Thread" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getThreadPosts}.
         * @memberof model.TreeHole
         * @typedef GetThreadPostsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.PostsResponse} [response] PostsResponse
         */

        /**
         * Calls GetThreadPosts.
         * @memberof model.TreeHole
         * @typedef GetThreadPosts
         * @type {{
         *   (request: model.IPostsQueryRequest, callback: model.TreeHole.GetThreadPostsCallback): void;
         *   (request: model.IPostsQueryRequest): Promise<model.PostsResponse>;
         *   readonly name: "GetThreadPosts";
         *   readonly path: "/model.TreeHole/GetThreadPosts";
         *   readonly requestType: "PostsQueryRequest";
         *   readonly responseType: "PostsResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetThreadPosts.
         * @name model.TreeHole#getThreadPosts
         * @type {model.TreeHole.GetThreadPosts}
         */
        $Object.defineProperties(TreeHole.prototype.getThreadPosts = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getThreadPosts, $root.model.PostsQueryRequest, $root.model.PostsResponse, request, callback);
        }, {
            name: { value: "GetThreadPosts" },
            path: { value: "/model.TreeHole/GetThreadPosts" },
            requestType: { value: "PostsQueryRequest" },
            responseType: { value: "PostsResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getThreadPostsEx}.
         * @memberof model.TreeHole
         * @typedef GetThreadPostsExCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.PostsResponse} [response] PostsResponse
         */

        /**
         * Calls GetThreadPostsEx.
         * @memberof model.TreeHole
         * @typedef GetThreadPostsEx
         * @type {{
         *   (request: model.IPostsQueryRequestEx, callback: model.TreeHole.GetThreadPostsExCallback): void;
         *   (request: model.IPostsQueryRequestEx): Promise<model.PostsResponse>;
         *   readonly name: "GetThreadPostsEx";
         *   readonly path: "/model.TreeHole/GetThreadPostsEx";
         *   readonly requestType: "PostsQueryRequestEx";
         *   readonly responseType: "PostsResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetThreadPostsEx.
         * @name model.TreeHole#getThreadPostsEx
         * @type {model.TreeHole.GetThreadPostsEx}
         */
        $Object.defineProperties(TreeHole.prototype.getThreadPostsEx = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getThreadPostsEx, $root.model.PostsQueryRequestEx, $root.model.PostsResponse, request, callback);
        }, {
            name: { value: "GetThreadPostsEx" },
            path: { value: "/model.TreeHole/GetThreadPostsEx" },
            requestType: { value: "PostsQueryRequestEx" },
            responseType: { value: "PostsResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#rateThread}.
         * @memberof model.TreeHole
         * @typedef RateThreadCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.Thread} [response] Thread
         */

        /**
         * Calls RateThread.
         * @memberof model.TreeHole
         * @typedef RateThread
         * @type {{
         *   (request: model.IRateRequest, callback: model.TreeHole.RateThreadCallback): void;
         *   (request: model.IRateRequest): Promise<model.Thread>;
         *   readonly name: "RateThread";
         *   readonly path: "/model.TreeHole/RateThread";
         *   readonly requestType: "RateRequest";
         *   readonly responseType: "Thread";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls RateThread.
         * @name model.TreeHole#rateThread
         * @type {model.TreeHole.RateThread}
         */
        $Object.defineProperties(TreeHole.prototype.rateThread = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.rateThread, $root.model.RateRequest, $root.model.Thread, request, callback);
        }, {
            name: { value: "RateThread" },
            path: { value: "/model.TreeHole/RateThread" },
            requestType: { value: "RateRequest" },
            responseType: { value: "Thread" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#favThread}.
         * @memberof model.TreeHole
         * @typedef FavThreadCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.Thread} [response] Thread
         */

        /**
         * Calls FavThread.
         * @memberof model.TreeHole
         * @typedef FavThread
         * @type {{
         *   (request: model.IFavRequest, callback: model.TreeHole.FavThreadCallback): void;
         *   (request: model.IFavRequest): Promise<model.Thread>;
         *   readonly name: "FavThread";
         *   readonly path: "/model.TreeHole/FavThread";
         *   readonly requestType: "FavRequest";
         *   readonly responseType: "Thread";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls FavThread.
         * @name model.TreeHole#favThread
         * @type {model.TreeHole.FavThread}
         */
        $Object.defineProperties(TreeHole.prototype.favThread = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.favThread, $root.model.FavRequest, $root.model.Thread, request, callback);
        }, {
            name: { value: "FavThread" },
            path: { value: "/model.TreeHole/FavThread" },
            requestType: { value: "FavRequest" },
            responseType: { value: "Thread" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#ratePost}.
         * @memberof model.TreeHole
         * @typedef RatePostCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.Post} [response] Post
         */

        /**
         * Calls RatePost.
         * @memberof model.TreeHole
         * @typedef RatePost
         * @type {{
         *   (request: model.IRateRequest, callback: model.TreeHole.RatePostCallback): void;
         *   (request: model.IRateRequest): Promise<model.Post>;
         *   readonly name: "RatePost";
         *   readonly path: "/model.TreeHole/RatePost";
         *   readonly requestType: "RateRequest";
         *   readonly responseType: "Post";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls RatePost.
         * @name model.TreeHole#ratePost
         * @type {model.TreeHole.RatePost}
         */
        $Object.defineProperties(TreeHole.prototype.ratePost = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.ratePost, $root.model.RateRequest, $root.model.Post, request, callback);
        }, {
            name: { value: "RatePost" },
            path: { value: "/model.TreeHole/RatePost" },
            requestType: { value: "RateRequest" },
            responseType: { value: "Post" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#appreciateThread}.
         * @memberof model.TreeHole
         * @typedef AppreciateThreadCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.Thread} [response] Thread
         */

        /**
         * Calls AppreciateThread.
         * @memberof model.TreeHole
         * @typedef AppreciateThread
         * @type {{
         *   (request: model.IAppreciateRequest, callback: model.TreeHole.AppreciateThreadCallback): void;
         *   (request: model.IAppreciateRequest): Promise<model.Thread>;
         *   readonly name: "AppreciateThread";
         *   readonly path: "/model.TreeHole/AppreciateThread";
         *   readonly requestType: "AppreciateRequest";
         *   readonly responseType: "Thread";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls AppreciateThread.
         * @name model.TreeHole#appreciateThread
         * @type {model.TreeHole.AppreciateThread}
         */
        $Object.defineProperties(TreeHole.prototype.appreciateThread = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.appreciateThread, $root.model.AppreciateRequest, $root.model.Thread, request, callback);
        }, {
            name: { value: "AppreciateThread" },
            path: { value: "/model.TreeHole/AppreciateThread" },
            requestType: { value: "AppreciateRequest" },
            responseType: { value: "Thread" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#appreciatePost}.
         * @memberof model.TreeHole
         * @typedef AppreciatePostCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.Post} [response] Post
         */

        /**
         * Calls AppreciatePost.
         * @memberof model.TreeHole
         * @typedef AppreciatePost
         * @type {{
         *   (request: model.IAppreciateRequest, callback: model.TreeHole.AppreciatePostCallback): void;
         *   (request: model.IAppreciateRequest): Promise<model.Post>;
         *   readonly name: "AppreciatePost";
         *   readonly path: "/model.TreeHole/AppreciatePost";
         *   readonly requestType: "AppreciateRequest";
         *   readonly responseType: "Post";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls AppreciatePost.
         * @name model.TreeHole#appreciatePost
         * @type {model.TreeHole.AppreciatePost}
         */
        $Object.defineProperties(TreeHole.prototype.appreciatePost = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.appreciatePost, $root.model.AppreciateRequest, $root.model.Post, request, callback);
        }, {
            name: { value: "AppreciatePost" },
            path: { value: "/model.TreeHole/AppreciatePost" },
            requestType: { value: "AppreciateRequest" },
            responseType: { value: "Post" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getUnreadNotificationCount}.
         * @memberof model.TreeHole
         * @typedef GetUnreadNotificationCountCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.CountReply} [response] CountReply
         */

        /**
         * Calls GetUnreadNotificationCount.
         * @memberof model.TreeHole
         * @typedef GetUnreadNotificationCount
         * @type {{
         *   (request: model.IEmptyRequest, callback: model.TreeHole.GetUnreadNotificationCountCallback): void;
         *   (request: model.IEmptyRequest): Promise<model.CountReply>;
         *   readonly name: "GetUnreadNotificationCount";
         *   readonly path: "/model.TreeHole/GetUnreadNotificationCount";
         *   readonly requestType: "EmptyRequest";
         *   readonly responseType: "CountReply";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetUnreadNotificationCount.
         * @name model.TreeHole#getUnreadNotificationCount
         * @type {model.TreeHole.GetUnreadNotificationCount}
         */
        $Object.defineProperties(TreeHole.prototype.getUnreadNotificationCount = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getUnreadNotificationCount, $root.model.EmptyRequest, $root.model.CountReply, request, callback);
        }, {
            name: { value: "GetUnreadNotificationCount" },
            path: { value: "/model.TreeHole/GetUnreadNotificationCount" },
            requestType: { value: "EmptyRequest" },
            responseType: { value: "CountReply" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getAllNotifications}.
         * @memberof model.TreeHole
         * @typedef GetAllNotificationsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.NotificationResponse} [response] NotificationResponse
         */

        /**
         * Calls GetAllNotifications.
         * @memberof model.TreeHole
         * @typedef GetAllNotifications
         * @type {{
         *   (request: model.INotificationQueryRequest, callback: model.TreeHole.GetAllNotificationsCallback): void;
         *   (request: model.INotificationQueryRequest): Promise<model.NotificationResponse>;
         *   readonly name: "GetAllNotifications";
         *   readonly path: "/model.TreeHole/GetAllNotifications";
         *   readonly requestType: "NotificationQueryRequest";
         *   readonly responseType: "NotificationResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetAllNotifications.
         * @name model.TreeHole#getAllNotifications
         * @type {model.TreeHole.GetAllNotifications}
         */
        $Object.defineProperties(TreeHole.prototype.getAllNotifications = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getAllNotifications, $root.model.NotificationQueryRequest, $root.model.NotificationResponse, request, callback);
        }, {
            name: { value: "GetAllNotifications" },
            path: { value: "/model.TreeHole/GetAllNotifications" },
            requestType: { value: "NotificationQueryRequest" },
            responseType: { value: "NotificationResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getCreateIdentityQuota}.
         * @memberof model.TreeHole
         * @typedef GetCreateIdentityQuotaCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.QuotaResponse} [response] QuotaResponse
         */

        /**
         * Calls GetCreateIdentityQuota.
         * @memberof model.TreeHole
         * @typedef GetCreateIdentityQuota
         * @type {{
         *   (request: model.IEmptyRequest, callback: model.TreeHole.GetCreateIdentityQuotaCallback): void;
         *   (request: model.IEmptyRequest): Promise<model.QuotaResponse>;
         *   readonly name: "GetCreateIdentityQuota";
         *   readonly path: "/model.TreeHole/GetCreateIdentityQuota";
         *   readonly requestType: "EmptyRequest";
         *   readonly responseType: "QuotaResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetCreateIdentityQuota.
         * @name model.TreeHole#getCreateIdentityQuota
         * @type {model.TreeHole.GetCreateIdentityQuota}
         */
        $Object.defineProperties(TreeHole.prototype.getCreateIdentityQuota = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getCreateIdentityQuota, $root.model.EmptyRequest, $root.model.QuotaResponse, request, callback);
        }, {
            name: { value: "GetCreateIdentityQuota" },
            path: { value: "/model.TreeHole/GetCreateIdentityQuota" },
            requestType: { value: "EmptyRequest" },
            responseType: { value: "QuotaResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#createIdentity}.
         * @memberof model.TreeHole
         * @typedef CreateIdentityCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.User} [response] User
         */

        /**
         * Calls CreateIdentity.
         * @memberof model.TreeHole
         * @typedef CreateIdentity
         * @type {{
         *   (request: model.IEmptyRequest, callback: model.TreeHole.CreateIdentityCallback): void;
         *   (request: model.IEmptyRequest): Promise<model.User>;
         *   readonly name: "CreateIdentity";
         *   readonly path: "/model.TreeHole/CreateIdentity";
         *   readonly requestType: "EmptyRequest";
         *   readonly responseType: "User";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls CreateIdentity.
         * @name model.TreeHole#createIdentity
         * @type {model.TreeHole.CreateIdentity}
         */
        $Object.defineProperties(TreeHole.prototype.createIdentity = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.createIdentity, $root.model.EmptyRequest, $root.model.User, request, callback);
        }, {
            name: { value: "CreateIdentity" },
            path: { value: "/model.TreeHole/CreateIdentity" },
            requestType: { value: "EmptyRequest" },
            responseType: { value: "User" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#disableIdentity}.
         * @memberof model.TreeHole
         * @typedef DisableIdentityCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.User} [response] User
         */

        /**
         * Calls DisableIdentity.
         * @memberof model.TreeHole
         * @typedef DisableIdentity
         * @type {{
         *   (request: model.IIdentity, callback: model.TreeHole.DisableIdentityCallback): void;
         *   (request: model.IIdentity): Promise<model.User>;
         *   readonly name: "DisableIdentity";
         *   readonly path: "/model.TreeHole/DisableIdentity";
         *   readonly requestType: "Identity";
         *   readonly responseType: "User";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls DisableIdentity.
         * @name model.TreeHole#disableIdentity
         * @type {model.TreeHole.DisableIdentity}
         */
        $Object.defineProperties(TreeHole.prototype.disableIdentity = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.disableIdentity, $root.model.Identity, $root.model.User, request, callback);
        }, {
            name: { value: "DisableIdentity" },
            path: { value: "/model.TreeHole/DisableIdentity" },
            requestType: { value: "Identity" },
            responseType: { value: "User" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getPunishments}.
         * @memberof model.TreeHole
         * @typedef GetPunishmentsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.PunishmentsResponse} [response] PunishmentsResponse
         */

        /**
         * Calls GetPunishments.
         * @memberof model.TreeHole
         * @typedef GetPunishments
         * @type {{
         *   (request: model.IEmptyRequest, callback: model.TreeHole.GetPunishmentsCallback): void;
         *   (request: model.IEmptyRequest): Promise<model.PunishmentsResponse>;
         *   readonly name: "GetPunishments";
         *   readonly path: "/model.TreeHole/GetPunishments";
         *   readonly requestType: "EmptyRequest";
         *   readonly responseType: "PunishmentsResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetPunishments.
         * @name model.TreeHole#getPunishments
         * @type {model.TreeHole.GetPunishments}
         */
        $Object.defineProperties(TreeHole.prototype.getPunishments = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getPunishments, $root.model.EmptyRequest, $root.model.PunishmentsResponse, request, callback);
        }, {
            name: { value: "GetPunishments" },
            path: { value: "/model.TreeHole/GetPunishments" },
            requestType: { value: "EmptyRequest" },
            responseType: { value: "PunishmentsResponse" },
            requestStream: { value: $undefined },
            responseStream: { value: $undefined }
        });

        /**
         * Callback as used by {@link model.TreeHole#getUserStats}.
         * @memberof model.TreeHole
         * @typedef GetUserStatsCallback
         * @type {function}
         * @param {Error|null} error Error, if any
         * @param {model.UserStatsResponse} [response] UserStatsResponse
         */

        /**
         * Calls GetUserStats.
         * @memberof model.TreeHole
         * @typedef GetUserStats
         * @type {{
         *   (request: model.IEmptyRequest, callback: model.TreeHole.GetUserStatsCallback): void;
         *   (request: model.IEmptyRequest): Promise<model.UserStatsResponse>;
         *   readonly name: "GetUserStats";
         *   readonly path: "/model.TreeHole/GetUserStats";
         *   readonly requestType: "EmptyRequest";
         *   readonly responseType: "UserStatsResponse";
         *   readonly requestStream: undefined;
         *   readonly responseStream: undefined;
         * }}
         */

        /**
         * Calls GetUserStats.
         * @name model.TreeHole#getUserStats
         * @type {model.TreeHole.GetUserStats}
         */
        $Object.defineProperties(TreeHole.prototype.getUserStats = function(request, callback) {
            return $protobuf.rpc.Service.prototype.rpcCall.call(this, TreeHole.prototype.getUserStats, $root.model.EmptyRequest, $root.model.UserStatsResponse, request, callback);
        }, {
            name: { value: "GetUserStats" },
            path: { value: "/model.TreeHole/GetUserStats" },
            requestType: { value: "EmptyRequest" },
            responseType: { value: "UserStatsResponse" },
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
